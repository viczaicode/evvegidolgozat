<?php

namespace Database\Seeders;

use App\Models\Szavak;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

use function Symfony\Component\Clock\now;

class SzavakSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Szavak::create(['angol' => 'Cat', 'magyar' => 'Macska', 'temaId' => 1, 'created_at' => now(), 'updated_at' => now()]);
        Szavak::create(['angol' => 'Green', 'magyar' => 'Zold', 'temaId' => 2, 'created_at' => now(), 'updated_at' => now()]);
        Szavak::create(['angol' => 'Monkey', 'magyar' => 'Majom', 'temaId' => 1, 'created_at' => now(), 'updated_at' => now()]);
        Szavak::create(['angol' => 'Red', 'magyar' => 'Piros', 'temaId' => 2, 'created_at' => now(), 'updated_at' => now()]);
    }
}
