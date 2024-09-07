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
        Schema::create('ordered_products_archive', function (Blueprint $table) {
            
            $table->id('ordered_product_id');
            $table->unsignedBigInteger('order_id');
            $table->unsignedBigInteger('product_id');
            $table->integer('quantity');
            $table->decimal('price', 10, 2);
            $table->dateTime('buying_date');

            //Relationships
            $table->foreign('order_id')->references('order_id')->on('orders_archive')->onDelete('cascade');
            $table->foreign('product_id')->references('product_id')->on('products_archive')->onDelete('cascade');
            
        });


    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ordered_products_archive');
    }
};
