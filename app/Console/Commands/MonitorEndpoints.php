<?php

namespace App\Console\Commands;

use App\Models\Endpoint;
use App\Models\MonitoringLog;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class MonitorEndpoints extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'monitor:endpoints';

    protected $description = 'Check API status and send Telegram alerts if down';


    /**
     * Execute the console command.
     */
    public function handle()
    {
        $endpoints = Endpoint::all();

        if ($endpoints->isEmpty()) {
            $this->info('No endpoints to monitor.');
            return;
        }

        foreach ($endpoints as $endpoint) {
            try {
                $startTime = microtime(true);
                // API 
                $response = Http::timeout(5)->get($endpoint->url);
                $endTime = microtime(true);

                $responseTime = round(($endTime - $startTime) * 1000);
                $status = $response->successful() ? 'Up' : 'Down';

                // Alert Logic
                if (($endpoint->status === 'Up' || is_null($endpoint->status)) && $status === 'Down') {
                    $this->sendTelegramAlert($endpoint->name, $endpoint->url, "Status: " . $response->status());
                }

                // Database Status Update 
                $endpoint->update(['status' => $status]);

                // Log 
                MonitoringLog::create([
                    'endpoint_id' => $endpoint->id,
                    'status_code' => $response->status(),
                    'response_time' => $responseTime,
                    'checked_at' => now(),
                ]);

                $this->info("Checked {$endpoint->name}: {$status} ({$responseTime}ms)");
            } catch (\Exception $e) {
                if ($endpoint->status !== 'Down') {
                    $this->sendTelegramAlert($endpoint->name, $endpoint->url, "Connection Error or Timeout");
                }

                $endpoint->update(['status' => 'Down']);

                MonitoringLog::create([
                    'endpoint_id' => $endpoint->id,
                    'status_code' => 500,
                    'response_time' => 0,
                    'checked_at' => now(),
                ]);

                $this->error("Failed {$endpoint->name}: Down");
            }
        }
    }

    private function sendTelegramAlert($name, $url, $reason = "Server is unreachable")
    {
        $token = config('services.telegram.bot_token') ?? env('TELEGRAM_BOT_TOKEN');
        $chatId = config('services.telegram.chat_id') ?? env('TELEGRAM_CHAT_ID');

        // Token
        if (!$token || !$chatId) {
            Log::error("Telegram Token or Chat ID is missing in .env file.");
            return;
        }

        $message = "🚨 *API MONITOR ALERT*\n\n";
        $message .= "🖥 *Server:* {$name}\n";
        $message .= "🔗 *URL:* {$url}\n";
        $message .= "❌ *Status:* DOWN\n";
        $message .= "💬 *Reason:* {$reason}\n";
        $message .= "⏰ *Time:* " . now()->format('Y-m-d H:i:s');

        try {
            $response = Http::post("https://api.telegram.org/bot{$token}/sendMessage", [
                'chat_id' => $chatId,
                'text' => $message,
                'parse_mode' => 'Markdown'
            ]);

            if ($response->successful()) {
                $this->info("Telegram Alert Sent to {$chatId}!");
            } else {
                $this->error("Telegram Error: " . $response->body());
            }

        } catch (\Exception $e) {
            Log::error("Telegram API Error: " . $e->getMessage());
        }
    }
}
