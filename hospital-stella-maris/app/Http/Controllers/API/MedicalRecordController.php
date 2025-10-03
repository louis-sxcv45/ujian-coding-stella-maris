<?php

namespace App\Http\Controllers\API;

use Illuminate\Http\Request;
use App\Models\MedicalRecord;
use App\Http\Controllers\Controller;

class MedicalRecordController extends Controller
{
    //
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'doctor') {
            $records = MedicalRecord::with(['patient', 'doctor'])->get();
        } else {
            // pasien hanya boleh lihat catatan miliknya
            $records = MedicalRecord::with(['patient', 'doctor'])
                ->where('patientId', $user->id)
                ->get();
        }

        return response()->json($records, 200);
    }

    /**
     * Dokter menambahkan rekam medis pasien
     */
    public function store(Request $request)
    {
        $user = $request->user();

        if ($user->role !== 'doctor') {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $request->validate([
            'patientId'     => 'required|exists:users,id',
            'date'          => 'required|date',
            'complaint'     => 'nullable|string',
            'diagnosis'     => 'nullable|string',
            'weight'        => 'nullable|numeric',
            'height'        => 'nullable|numeric',
            'bloodPressure' => 'nullable|string',
            'temperature'   => 'nullable|numeric',
            'notes'         => 'nullable|string',
        ]);

        $record = MedicalRecord::create([
            'patientId'     => $request->patientId,
            'doctorId'      => $user->id, // dokter dari token login
            'date'          => $request->date,
            'complaint'     => $request->complaint,
            'diagnosis'     => $request->diagnosis,
            'weight'        => $request->weight,
            'height'        => $request->height,
            'bloodPressure' => $request->bloodPressure,
            'temperature'   => $request->temperature,
            'notes'         => $request->notes,
        ]);

        return response()->json($record, 201);
    }

    /**
     * Show record detail
     */
    public function show(Request $request, $id)
    {
        $record = MedicalRecord::with(['patient', 'doctor'])->findOrFail($id);
        $user = $request->user();

        // pasien hanya boleh lihat miliknya
        if ($user->role === 'patient' && $record->patientId !== $user->id) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        return response()->json($record, 200);
    }

    public function getByPatient(Request $request, $userId)
    {
        $user = $request->user();

        if ($user->role === 'patient' && $user->id != $userId) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        $records = MedicalRecord::with(['patient', 'doctor'])
            ->where('patientId', $userId)
            ->get();

        return response()->json($records, 200);
    }
}
