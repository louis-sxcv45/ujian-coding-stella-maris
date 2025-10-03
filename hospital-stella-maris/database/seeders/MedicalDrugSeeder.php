<?php

namespace Database\Seeders;

use App\Models\MedicalDrug;
use Illuminate\Database\Seeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class MedicalDrugSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        $drugs = [
            [
                'drugName' => 'Vitamin Ibu Hamil Stella Maris',
                'quantity' => 50,
                'price' => 120000
            ],
            [
                'drugName' => 'Suplemen Kalsium Stella Maris',
                'quantity' => 30,
                'price' => 90000
            ],
            [
                'drugName' => 'Syrup Multivitamin Anak Stella Maris',
                'quantity' => 40,
                'price' => 80000
            ],
            [
                'drugName' => 'Obat Batuk Anak Stella Maris',
                'quantity' => 25,
                'price' => 60000
            ],
            [
                'drugName' => 'Minyak Telon Stella Maris',
                'quantity' => 60,
                'price' => 45000
            ],
        ];

        foreach ($drugs as $drug) {
            MedicalDrug::create($drug);
        }
    }
}
