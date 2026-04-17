<?php

namespace Database\Seeders;

use App\Models\Tema;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TemaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Tema::create(['temanev' => 'allatok', 'created_at' => now(), 'updated_at' => now()]);
        Tema::create(['temanev' => 'szinek', 'created_at' => now(), 'updated_at' => now()]);
        
    }
}
