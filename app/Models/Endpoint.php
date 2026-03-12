<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Endpoint extends Model
{
    protected $fillable = ['name', 'url', 'status'];

    public function logs(): HasMany
    {
        return $this->hasMany(MonitoringLog::class);
    }

    public function latestLog()
    {
        return $this->hasOne(MonitoringLog::class)->latestOfMany();
    }
}
