<?php

namespace App\Http\Controllers\API;

use Carbon\Carbon;
use App\Models\QueuePatient;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class QueuePatientController extends Controller
{
    //
    public function store(Request $request)
    {
        $request->validate([
            'doctorId' => 'required|exists:users,id'
        ]);

        $today = Carbon::today()->toDateString();

        $lastQueue = QueuePatient::where('doctorId', $request->doctorId)
            ->where('date', $today)
            ->max('numberQueue');

        $nextQueue = $lastQueue ? $lastQueue + 1 : 1;

        $queue = QueuePatient::create([
            'date'       => $today,
            'numberQueue' => $nextQueue,
            'status'     => 'waiting',
            'patientId'  => auth()->id(),
            'doctorId'   => $request->doctorId,
        ]);

        return response()->json([
            'message' => 'Antrian berhasil dibuat',
            'data'    => $queue
        ]);
    }

    // Ambil antrian milik user login
    public function myQueue()
    {
        $today = Carbon::today()->toDateString();

        $queue = QueuePatient::where('patientId', auth()->id())
            ->where('date', $today)
            ->where('status', 'waiting') // hanya yang status waiting
            ->with('doctor')
            ->first();

        if (!$queue) {
            return response()->json([
                'message' => 'Anda belum mendaftar antrian hari ini'
            ], 404);
        }

        return response()->json($queue);
    }


    // Route: PUT /api/queue/{id}/finish
    public function finishQueue($id)
    {
        $queue = QueuePatient::where('id', $id)
            ->where('patientId', auth()->id())
            ->firstOrFail();

        $queue->status = 'finished';
        $queue->save();

        return response()->json([
            'message' => 'Antrian selesai',
            'data' => $queue
        ]);
    }
}
