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
        Schema::create('messages_archive', function (Blueprint $table) {
            $table->id();
            //$table->timestamps();
            $table->unsignedBigInteger('message_id');
            $table->unsignedBigInteger('Chat_id');
            $table->unsignedBigInteger('user_id');
            $table->unsignedBigInteger('Reciver_id');
            $table->string('content',255);
            $table->dateTime('date_time_of_send');
            $table->unsignedBigInteger('attachment_id');
            $table->dateTime('archive_date');

            //Relationships
            $table->foreign('attachment_id')->references('id')->on('attachments_archive')->onDelete('cascade');


        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('messages_archive');
    }
};
