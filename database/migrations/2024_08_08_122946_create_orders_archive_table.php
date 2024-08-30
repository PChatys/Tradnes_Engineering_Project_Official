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
        Schema::create('orders_archive', function (Blueprint $table) {
            $table->id();
            //$table->timestamps();
            $table->unsignedBigInteger('order_id')->unique();
            $table->unsignedBigInteger('payment_id')->unique();
            $table->decimal('total', 10, 2);
            $table->string('status', 20);
            $table->string('payment_type', 20);
            $table->dateTime('archive_date');

            //Relationships
            $table->foreign('payment_id')->references('id')->on('payments')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders_archive');
    }
};
