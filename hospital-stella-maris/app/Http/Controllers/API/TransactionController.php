<?php

namespace App\Http\Controllers\API;

use App\Models\MedicalDrug;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Validator;


class TransactionController extends Controller
{
    //
    public function checkout(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'userId' => 'required|exists:users,id',
            'drugsId' => 'required|exists:medical_drugs,id',
            'quantity' => 'required|integer|min:1',
            'totalPrice' => 'required|numeric|min:0'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 400);
        }

        DB::beginTransaction();
        try {
            $drug = MedicalDrug::find($request->drugsId);

            if ($drug->quantity < $request->quantity) {
                return response()->json([
                    'success' => false,
                    'message' => 'Stok obat tidak mencukupi'
                ], 400);
            }

            // Kurangi stok
            $drug->quantity -= $request->quantity;
            $drug->save();

            // Buat transaksi
            $transaction = Transaction::create([
                'userId' => $request->userId,
                'drugsId' => $request->drugsId,
                'quantity' => $request->quantity,
                'totalPrice' => $request->totalPrice,
                'status' => 'bayar'
            ]);

            $transaction->load('drug', 'user');

            // Kirim notifikasi ke Socket.IO server
            try {
                Http::post('http://localhost:3000/emit-checkout', [
                    'patientName' => $transaction->user->name ?? 'Anonim',
                    'drugName'    => $transaction->drug->drugName ?? 'Unknown',
                    'quantity'    => $transaction->quantity,
                ]);
            } catch (\Exception $e) {
                Log::error("❌ Gagal kirim notifikasi ke Socket.IO server: " . $e->getMessage());
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Checkout berhasil, transaksi dibuat dengan status bayar',
                'data' => $transaction
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error("❌ Error checkout: " . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan saat checkout'
            ], 500);
        }
    }

    public function myTransactions(Request $request)
    {
        $userId = $request->user()->id; // ambil user yang login

        $transactions = Transaction::where('userId', $userId)
            ->with('drug') // optional, jika ingin info obat, pastikan ada relasi drug di model
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar transaksi user',
            'data' => $transactions
        ]);
    }
}
