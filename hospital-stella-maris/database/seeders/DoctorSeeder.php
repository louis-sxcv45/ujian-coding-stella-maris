<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class DoctorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        User::create([
            'name' => 'Dr. John Doe',
            'email' => 'doctor@example.com',
            'password' => Hash::make('password123'),
            'role' => 'doctor',
            'no_hp' => '08124749144',
            'alamat' => 'Jl. Kesehatan No.10'
        ]);

        User::create([
            'name' => 'Dr. Jane Smith',
            'email' => 'doctor2@example.com',
            'password' => Hash::make('password123'),
            'role' => 'doctor',
            'no_hp' => '08213401133',
            'alamat' => 'Jl. Sehat No.20'
        ]);
    }
}
