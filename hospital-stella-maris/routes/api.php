<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\UserController;
use App\Http\Controllers\API\DoctorController;
use App\Http\Controllers\API\MedicalDrugController;
use App\Http\Controllers\API\QueuePatientController;
use App\Http\Controllers\API\MedicalRecordController;
use App\Http\Controllers\API\TransactionController;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('patients', [UserController::class, 'getPatients']);


    Route::post('/queue', [QueuePatientController::class, 'store']);
    Route::get('/my-queue', [QueuePatientController::class, 'myQueue']);
    Route::put('queue/{id}/finish', [QueuePatientController::class, 'finishQueue']);
    Route::get('drugs', [MedicalDrugController::class, 'index']);
    Route::get('drugs/{id}', [MedicalDrugController::class, 'show']);

    Route::get('medical-records', [MedicalRecordController::class, 'index']);
    Route::post('medical-records', [MedicalRecordController::class, 'store']);
    Route::get('medical-records/{id}', [MedicalRecordController::class, 'show']);
    Route::get('medical-records/patient/{userId}', [MedicalRecordController::class, 'getByPatient']);

    Route::get('/doctors', [DoctorController::class, 'getDoctors']);

    Route::post('transaction', [TransactionController::class, 'checkout']);
    Route::get('my-transaction', [TransactionController::class, 'myTransactions']);

    Route::post('logout', [UserController::class, 'logout']);
});

Route::post('register', [UserController::class, 'register']);
Route::post('login', [UserController::class, 'login']);
