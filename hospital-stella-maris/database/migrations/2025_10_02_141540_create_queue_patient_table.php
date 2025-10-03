<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('queue_patient', function (Blueprint $table) {
            $table->id();
            $table->date('date');
            $table->string('numberQueue');
            $table->string('status')->default('Waiting');
            $table->bigInteger('patientId');
            $table->bigInteger('doctorId');

            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('queue_patient');
    }
};
