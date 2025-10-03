<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Transaction extends Model
{
    //
    use HasFactory, SoftDeletes;

    protected $table = 'transaction';

    protected $fillable = [
        'userId',
        'drugsId',
        'quantity',
        'totalPrice',
        'status',
        'paymentMethod'
    ];

    protected $casts = [
        'totalPrice' => 'decimal:2',
        'quantity' => 'integer'
    ];

    public function user() {
        return $this->belongsTo(User::class, 'userId', 'id');
    }

    public function drug() {
        return $this->belongsTo(MedicalDrug::class, 'drugsId', 'id');
    }
}
