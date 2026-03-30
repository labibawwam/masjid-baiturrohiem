<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;

Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('/jadwal-salat', function () {
    // Kita simpan di Cache selama 1 jam biar gak nembak API MyQuran terus (biar kenceng!)
    return Cache::remember('jadwal_salat_klaten', 3600, function () {
        // 1. Cari ID Kota Klaten
        $search = Http::get("https://api.myquran.com/v3/sholat/kabkota/cari/klaten")->json();
        $idKota = $search['data'][0]['id'];

        // 2. Ambil Jadwal Hari Ini
        $jadwal = Http::get("https://api.myquran.com/v3/sholat/jadwal/{$idKota}/today?tz=Asia%2FJakarta")->json();
        
        return $jadwal['data'];
    });
});