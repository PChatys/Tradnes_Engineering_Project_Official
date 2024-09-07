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
        Schema::create('users_archive', function (Blueprint $table) {

            $table->id('user_archive_id');
            $table->unsignedBigInteger('user_id')->unique();
            $table->string('email');
            $table->string('phone_number', 15);
            $table->string('name_surname' , 70)-> nullable();
            $table->string('street', 50)-> nullable();
            $table->string('house_number', 10)-> nullable();
            $table->string('apartment_number', 10)-> nullable();
            $table->string('city', 50)-> nullable();
            $table->string('zip_code', 10)-> nullable();
            $table->string('type_account', 15);
            $table->string('NIP', 20)-> nullable();
            $table->timestamps();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users_archive');
    }
};
