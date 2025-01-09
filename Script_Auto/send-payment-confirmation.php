<?php

// Pełna ścieżka do katalogu projektu Laravel
$projectPath = '/home/server799400/ftp/tradenest/public_html/MarketPlace_X_with_paymets';

// Ustawienie katalogu roboczego
chdir($projectPath);

// Komenda Artisan do wykonania
$command = 'php artisan schedule:send-payment-confirmation';

// Zmienna na wynik komendy
$output = [];
$returnVar = null;

// Wykonanie komendy
exec($command, $output, $returnVar);

// Wyświetlenie wyniku
if ($returnVar === 0) {
    echo "Ponowne wysłanie emaili o przypomnieniu płatności zostało pomyślnie wykonane.\n";
    echo implode("\n", $output);
} else {
    echo "Wystąpił błąd podczas wykonywania komendy [Ponownego wysyłania wiadomości o przypomnieniu płatności]. Kod błędu: $returnVar\n";
    echo implode("\n", $output);
}

?>
