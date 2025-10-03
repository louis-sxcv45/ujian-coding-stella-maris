<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class MedicalRecord extends Model
{
    //
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'patientId',
        'doctorId',
        'date',
        'complaint',
        'diagnosis',
        'weight',
        'height',
        'bloodPressure',
        'temperature',
        'notes'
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
