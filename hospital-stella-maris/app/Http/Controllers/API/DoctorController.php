<?php

namespace App\Http\Controllers\API;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class DoctorController extends Controller
{
    //
    public function getDoctors()
    {
        // Ambil user yang role nya dokter saja
        $doctors = User::where('role', 'doctor')
            ->select('id', 'name') // hanya ambil id dan name
            ->get();

        return response()->json([
            'message' => 'List of Doctors',
            'data' => $doctors
        ], 200);
    }
}
