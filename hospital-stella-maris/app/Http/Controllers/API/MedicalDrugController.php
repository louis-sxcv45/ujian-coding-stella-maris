<?php

namespace App\Http\Controllers\API;

use App\Models\MedicalDrug;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class MedicalDrugController extends Controller
{
    //
    public function index()
    {
        // tampilkan semua obat
        return response()->json(MedicalDrug::all(), 200);
    }

    public function show($id)
    {
        // tampilkan detail 1 obat
        $drug = MedicalDrug::findOrFail($id);
        return response()->json($drug, 200);
    }
}
