<?php

// Pełna ścieżka do katalogu projektu Laravel
$projectPath = '/home/server799400/ftp/tradenest/public_html/MarketPlace_X_with_paymets';

// Ustawienie katalogu roboczego
chdir($projectPath);

// Komenda Artisan do uruchomienia kolejki
$command = 'php artisan queue:work --stop-when-empty';

$output = [];
$returnVar = null;

// Wykonanie komendy
exec($command, $output, $returnVar);

// Wyświetlenie wyniku
if ($returnVar === 0) {
    echo "Kolejka została pomyślnie przetworzona i zatrzymana.\n";
    echo implode("\n", $output);
} else {
    echo "Wystąpił błąd podczas przetwarzania kolejki. Kod błędu: $returnVar\n";
    echo implode("\n", $output);
}

?>
