<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class MedicalDrug extends Model
{
    //
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'drugName',
        'quantity',
        'price'
    ];

    public function transactions() {
        return $this->hasMany(Transaction::class, 'drugsId', 'id');
    }
}
