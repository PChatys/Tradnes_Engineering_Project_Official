import React, { useState, useEffect } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import Loading from "@/Components/Loading";
import axios from "axios";

export default function PaymentStatus({ auth, status, orderId, message }) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [paymentData, setPaymentData] = useState(null);

    useEffect(() => {
        const fetchPaymentStatus = async () => {
            setLoading(true);
            setError(null); // Resetuj błędy przy nowym żądaniu
            try {
                console.log("Fetching payment status for orderId:", orderId);

                // Sprawdź, czy orderId jest poprawny
                if (!orderId) {
                    console.error("Brak ID zamówienia.");
                    setError("Brak ID zamówienia.");
                    setLoading(false);
                    return;
                }

                const response = await axios.post(`/api/payment/show_payment_by_order_id`, {
                    orderId: orderId,
                });

                console.log("Pełna odpowiedź API:", response);

                if (response.status === 200 && response.data) {
                    console.log("Dane płatności:", response.data);
                    setPaymentData(response.data); // Bezpośrednio ustawiamy obiekt `data`
                } else {
                    const errorMsg = response.data?.message || "Nie znaleziono danych dotyczących płatności.";
                    console.error("Błąd w odpowiedzi API:", errorMsg);
                    setError(errorMsg);
                }
            } catch (error) {
                console.error("Błąd podczas pobierania statusu płatności:", error);
                setError("Błąd podczas pobierania statusu płatności.");
            } finally {
                setLoading(false);
            }
        };

        fetchPaymentStatus();
    }, [orderId]);

    // Funkcja zwracająca odpowiednią ikonę dla statusu płatności
    const getPaymentStatusIcon = (status) => {
        console.log("Status płatności:", status); // Logowanie statusu płatności
        switch (status) {
            case 'Oczekuje na płatność': // Status oczekiwania na płatność
                return <span role="img" aria-label="waiting" style={{ fontSize: '100px' }}>⏳</span>; // Ikona oczekiwania (hourglass)
            case 'Płatność anulowana': // Status anulowania płatności
                return <span role="img" aria-label="canceled" style={{ fontSize: '100px' }}>❌</span>; // Ikona anulowania (cross mark)
            case 'Zamówienie opłacone': // Status zamówienia opłaconego
                return <span role="img" aria-label="success" style={{ fontSize: '100px' }}>✔️</span>; // Ikona sukcesu (check mark)
            case 'Oczekiwanie na potwierdzenie': // Status oczekiwania na potwierdzenie
                return <span role="img" aria-label="confirmation" style={{ fontSize: '100px' }}>🔄</span>; // Ikona oczekiwania na potwierdzenie (arrows in a circle)
            case 'Błąd płatności': // Status błędu płatności
                return <span role="img" aria-label="error" style={{ fontSize: '100px' }}>⚠️</span>; // Ikona błędu (warning sign)
            default: // Dla nieznanych statusów
                return <span>Brak ikony</span>; // Jeśli status nie jest rozpoznany
        }
    };

    // Funkcja do formatowania daty na bardziej przyjazny format
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString('pl-PL', {
            weekday: 'long', // np. "piątek"
            year: 'numeric', // np. "2024"
            month: 'long', // np. "grudnia"
            day: 'numeric', // np. "29"
            hour: 'numeric', // np. "22"
            minute: 'numeric', // np. "08"
            second: 'numeric', // np. "53"
        });
    };

    // Funkcja do ponownego przetwarzania płatności
    const retryPayment = async () => {
        try {
            const paymentResponse = await axios.get("/payment", {
                params: { order_id: orderId }, // Przekaz ID zamówienia
            });

            // Sprawdź czy płatność została zainicjowana
            if (paymentResponse.data.status === "SUCCESS") {
                const redirectUrl = paymentResponse.data.redirectUri;

                // 3. Przekieruj użytkownika na stronę płatności
                window.location.href = redirectUrl;
            } else {
                console.error("Payment initialization failed:", paymentResponse.data);
            }
        } catch (error) {
            console.error("Błąd przy ponownym uruchamianiu płatności:", error);
        }
    };

    // Funkcja do przekierowania na stronę historii zakupów lub stronę główną
    const redirectToHistory = () => {
        // W przyszłości możesz przekierować na stronę historii zakupów
        console.log("W przyszłości użytkownik będzie przekierowany do historii zakupów.");
        // window.location.href = '/history'; // Przekierowanie na stronę historii zakupów w przyszłości
        window.location.href = '/'; // Tymczasowo przekierowanie na stronę główną
    };

    return (
        <>
            <Navbar user={auth.user} />
            <div className="payment-status-container" style={{ textAlign: "center", paddingTop: "50px" }}>
                <h1 style={{ color: "white"}}>Status płatności</h1>
                {status && <p>{message}</p>}
                {loading && <Loading />}
                {error && <p className="error">{error}</p>}
                {paymentData ? (
                    <>
                        {/* Ikona statusu na samej górze */}
                        <div className="payment-status-icon">
                            {getPaymentStatusIcon(paymentData.payment_status)}
                        </div>
                        
                        {/* Szczegóły płatności poniżej */}
                        <div className="payment-status-details" style={{ color: "white", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", marginTop: "20px" }}>
                            <p><strong>Numer zamówienia:</strong> {paymentData.order_id}</p>
                            <p><strong>Status płatności:</strong> {paymentData.payment_status}</p>
                            <p><strong>ID płatności:</strong> {paymentData.payment_id}</p>
                            <p><strong>Kwota:</strong> {paymentData.total} PLN</p>
                            <p><strong>Data aktualizacji:</strong> {formatDate(paymentData.uptade_at)}</p>
                        </div>

                        {/* Przycisk ponownej płatności, jeśli status to 'Płatność anulowana' */}
                        {paymentData.payment_status === "Płatność anulowana" && (
                            <button onClick={retryPayment} style={{ marginTop: "20px", padding: "10px 20px", backgroundColor: "#F44336", color: "white", fontSize: "16px", borderRadius: "5px" }}>
                                Ponów płatność
                            </button>
                        )}

                        {/* Przycisk przekierowania, jeśli status to 'Opłacone' lub 'Oczekuje na potwierdzenie' */}
                        {(paymentData.payment_status === "Zamówienie opłacone" || paymentData.payment_status === "Oczekiwanie na potwierdzenie") && (
                            <div>
                                <p>W przyszłości użytkownik będzie przekierowany do historii zakupów.</p>
                                <button onClick={redirectToHistory} style={{ marginTop: "20px", padding: "10px 20px", backgroundColor: "#4CAF50", color: "white", fontSize: "16px", borderRadius: "5px" }}>
                                    Przejdź do historii zakupów
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    !loading && !error && <p>Brak danych dotyczących płatności.</p>
                )}
            </div>
            <Footer />
        </>
    );
}
