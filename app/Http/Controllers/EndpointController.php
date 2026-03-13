<?php

namespace App\Http\Controllers;

use App\Models\Endpoint;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Inertia\Inertia;

class EndpointController extends Controller
{
    public function index()
    {
        $endpoints = Endpoint::with(['logs' => function ($query) {
            // endpoint
            $query->orderBy('checked_at', 'desc');
        }])
        ->latest()
        ->paginate(6)
        ->through(function ($endpoint) {
            // endpoint logs
            return [
                'id' => $endpoint->id,
                'name' => $endpoint->name,
                'url' => $endpoint->url,
                'status' => $endpoint->status,
                'logs' => $endpoint->logs->take(10),
            ];
        });

        return Inertia::render('dashboard', [
            'endpoints' => $endpoints
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'url' => 'required|url',
        ]);

        Endpoint::create($validated);

        Artisan::call('monitor:endpoints');

        return back()->with('message', 'API created successfully.');
    }

    public function destroy(Endpoint $endpoint)
    {
        $endpoint->delete();
        return back();
    }
}
