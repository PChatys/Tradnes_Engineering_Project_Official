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
        Schema::table('packages', function (Blueprint $table) {
            // Dodajemy pole wagi
            $table->float('weight')->after('package_type');  // Możesz umieścić je po kolumnie 'package_type' lub na końcu tabeli
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('packages', function (Blueprint $table) {
            // Usuwamy pole wagi, jeśli migracja zostanie wycofana
            $table->dropColumn('weight');
        });
    }
};
