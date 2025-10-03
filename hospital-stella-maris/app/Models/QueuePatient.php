<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class QueuePatient extends Model
{
    //
    use HasFactory, SoftDeletes;

    protected $table = 'queue_patient';

    protected $fillable = [
        'date',
        'numberQueue',
        'status',
        'patientId',
        'doctorId'
    ];

    public function patient()
    {
        return $this->belongsTo(User::class, 'patientId', 'id')
            ->where('role', 'pasien');
    }

    public function doctor()
    {
        return $this->belongsTo(User::class, 'doctorId', 'id')
            ->where('role', 'doctor');
    }
}
