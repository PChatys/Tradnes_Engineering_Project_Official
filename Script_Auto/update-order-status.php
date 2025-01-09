<?php

// Pełna ścieżka do katalogu projektu Laravel
$projectPath = '/home/server799400/ftp/tradenest/public_html/MarketPlace_X_with_paymets';

// Ustawienie katalogu roboczego
chdir($projectPath);

// Komenda Artisan do wykonania
$command = 'php artisan schedule:update-order-status';

$output = [];
$returnVar = null;

// Wykonanie komendy
exec($command, $output, $returnVar);

// Wyświetlenie wyniku
if ($returnVar === 0) {
    echo "Zaktualizowano status przesyłek.\n";
    echo implode("\n", $output);
} else {
    echo "Wystąpił błąd podczas aktualizacji przesyłek. Kod błędu: $returnVar\n";
    echo implode("\n", $output);
}

?>
