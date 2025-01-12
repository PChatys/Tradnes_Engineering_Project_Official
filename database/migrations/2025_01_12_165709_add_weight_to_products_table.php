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
        Schema::table('products', function (Blueprint $table) {
            // Dodajemy pole wagi
            $table->float('weight')->nullable()->after('height');  // Możesz umieścić je po kolumnie 'height' lub na końcu tabeli
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            // Usuwamy pole wagi, jeśli migracja zostanie wycofana
            $table->dropColumn('weight');
        });
    }
};
