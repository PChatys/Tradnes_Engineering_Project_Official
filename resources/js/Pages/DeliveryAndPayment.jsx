import React, { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import { Link } from "@inertiajs/react";
import DeliveryAndPaymentNavbar from "./Profile/Partials/DeliveryAndPaymentPartials/DeliveryAndPaymentNavbar";
import Footer from "@/Components/Footer";
import RecipientCart from "@/Pages/Profile/Partials/DeliveryAndPaymentPartials/RecipientCart";
import "../../css/DeliveryAndPayment.css";
import Loading from "@/Components/Loading";

export default function DeliveryAndPayment({ auth }) {
    const { userId } = usePage().props;
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState([]);
    const [totalProductsPrice, setTotalProductsPrice] = useState(0);
    const [totalDeliveryPrice, setTotalDeliveryPrice] = useState(0);
    const [totaPrice, setTotalPrice] = useState(0);
    const [deliveryAddress, setDeliveryAddress] = useState(null);
    const [deliveryType, setDeliveryType] = useState(null);
    const [paymentType, setPaymentType] = useState(null);


    // Logos state
    const [logos, setLogos] = useState({
        dhl: "",
        dpd: "",
        fedex: "",
        payu: "https://logo.clearbit.com/payu.com",
        blik: "https://logo.clearbit.com/blik.com"
    });


    // Fetching logos from Clearbit API
    const fetchLogo = (company) => {
        const logoUrl = `https://logo.clearbit.com/${company}.com`; // Construct URL dynamically
        setLogos(prevLogos => ({
            ...prevLogos,
            [company]: logoUrl
        }));
    };

    // UseEffect to fetch logos for the courier companies
    useEffect(() => {
        fetchLogo('dhl');
        fetchLogo('dpd');
        fetchLogo('fedex');
    }, []);



    const fetchCart = async () => {
        if (!userId) {
            console.error("User ID is not defined.");
            return;
        }
        setLoading(true);
        try {
            const cartResponse = await axios.get(
                `/api/basket/show_by_user_id/${userId}`
            );
            const cartItemsGroupedBySeller = cartResponse.data;

            // Calculate total price using the helper function
            const total = calculateTotalProductsPrice(cartItemsGroupedBySeller);
            setTotalProductsPrice(total); // Set the total price in state

            setCart(cartItemsGroupedBySeller);
        } catch (error) {
            console.error("Error fetching cart:", error);
        }
        setLoading(false);
    };

    // Helper function to calculate total price
    const calculateTotalProductsPrice = (cartItems) => {
        return cartItems.reduce((sum, sellerGroup) => {
            return (
                sum +
                sellerGroup.products.reduce(
                    (groupSum, item) =>
                        groupSum + item.product.price * item.quantity,
                    0
                )
            );
        }, 0);
    };

    useEffect(() => {
        fetchCart();
    }, [userId]);

    const handleBuyAndPayClick = async () => {
        if (!deliveryType) {
            alert("Wybierz metodę dostawy.");
            return;
        }
        if (!paymentType) {
            alert("Wybierz metodę płatności.");
            return;
        }
        if (!deliveryAddress) {
            alert("Nie wybrano adresu dostawy.");
            return;
        }
    
        try {
            // 1. Utwórz zamówienie
            const orderResponse = await axios.post("/api/order_details/add", {
                user_id: userId,
                name: deliveryAddress.name,
                surname: deliveryAddress.surname,
                phone_number: deliveryAddress.phone_number,
                street: deliveryAddress.street,
                house_number: deliveryAddress.house_number,
                apartment_number: deliveryAddress.apartment_number,
                city: deliveryAddress.city,
                zip_code: deliveryAddress.zip_code,
                company_name: deliveryAddress.company_name,
                NIP: deliveryAddress.NIP,
                delivery_type: deliveryType,
                payment_type: paymentType,
                company: null,
                status: null,
            });
    
            // Sprawdź czy zamówienie zostało utworzone
            if (orderResponse.data.success) {
                console.log(orderResponse.data.message); // Wyświetl komunikat o sukcesie
                const orderId = orderResponse.data.order_id;
                console.log("Order ID: ", orderId); // Sprawdź order_id w konsoli
    
                if (paymentType !== "Gotówka") {
                    // 2. Utwórz płatność kartą lub BLIK
                    try {
                        const paymentResponse = await axios.get("/payment", {
                            params: {
                                order_id: orderId, // Przekaz ID zamówienia
                                type: paymentType === "BLIK" ? "PBL" : null, // Jeśli BLIK, ustaw typ na "PBL"
                                value: paymentType === "BLIK" ? "blik" : null, // Jeśli BLIK, ustaw wartość na "blik"
                            },
                        });
                
                        // Sprawdź, czy płatność została zainicjowana
                        if (paymentResponse.data.status === "SUCCESS") {
                            const redirectUrl = paymentResponse.data.redirectUri;
                
                            // 3. Przekieruj użytkownika na stronę płatności
                            window.location.href = redirectUrl;
                        } else {
                            console.error("Payment initialization failed:", paymentResponse.data);
                            // Możesz dodać komunikat o błędzie dla użytkownika
                            alert("Nie udało się zainicjować płatności. Spróbuj ponownie.");
                        }
                    } catch (error) {
                        console.error("Błąd przy inicjalizacji płatności:", error);
                        // Obsługa błędu dla użytkownika
                        alert("Wystąpił błąd podczas przetwarzania płatności. Spróbuj ponownie.");
                    }
                } else {
                    // 2. Utwórz płatność za pobraniem
                    try {
                        const ChangeStatusCash = await axios.post("/api/payment/change_status_cash", {
                            order_id: orderId,
                        });
                    
                        sessionStorage.setItem("orderId", ChangeStatusCash.data.orderId);
                    
                        if (ChangeStatusCash.data.status === "SUCCESS") {
                            console.log(
                                "Status płatności za pobraniem zaktualizowany: " +
                                    ChangeStatusCash.data.orderId
                            );
                    
                            // Wywołaj kontroler, który zajmie się przekierowaniem
                            try {
                                const redirectResponse = await axios.get(`/get-session?orderId=${orderId}`);
                                window.location.href = `/order/confirm_order?orderId=${orderId}`; 

                                console.log("Przekierowano na stronę zamówienia:", redirectResponse);
                            } catch (redirectError) {
                                console.error(
                                    "Błąd podczas wywoływania przekierowania w /get-session:",
                                    redirectError
                                );
                                alert("Wystąpił problem podczas przekierowania.");
                            }
                        } else {
                            console.error(
                                "Błąd przy zmianie statusu płatności za pobraniem:",
                                ChangeStatusCash.data
                            );
                            alert("Nie udało się zmienić statusu płatności za pobraniem.");
                        }
                    } catch (error) {
                        console.error("Błąd przy płatności za pobraniem:", error);
                        alert("Wystąpił błąd podczas przetwarzania płatności za pobraniem.");
                    }
                }
                




            } else {
                console.error("Order creation failed:", orderResponse.data.message);
            }
        } catch (error) {
            console.error("Error during order or payment process:", error);
        }
    };

    
    const formatProductNameToSlug = (name) => {
        return name
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w-]+/g, "");
    };

    const formatProductCount = (count) => {
        if (count === 1) return "1 produkt";
        if (count >= 2 && count <= 4) return `${count} produkty`;
        return `${count} produktów`;
    };

    const calculateSellerTotalPrice = (products) => {
        return products.reduce((total, item) => {
            return total + item.quantity * item.product.price;
        }, 0);
    };

    if (loading) {
        return (
            <>
                <DeliveryAndPaymentNavbar user={auth.user} />
                <Loading />
                <Footer />
            </>
        );
    }
    return (
        <>
            <DeliveryAndPaymentNavbar user={auth.user} />
            <div className="DeliveryAndPayment-container">
                <div className="left-container">
                    <RecipientCart
                        userId={auth.user.id}
                        deliveryAddress={deliveryAddress}
                        setDeliveryAddress={setDeliveryAddress}
                    />
                    <div className="delivery-cart">
                        <h1>Metody dostawy</h1>
                        <div className="delivery-products-container">
                            {cart.length === 0 ? (
                                console.error("Empty cart")
                            ) : (
                                <div className="seller-container">
                                    {cart.map((sellerGroup) => (
                                        <div
                                            key={sellerGroup.seller_id}
                                            className="seller-group"
                                        >
                                            <h2 className="seller-name">
                                                Przesyłka od:{" "}
                                                {sellerGroup.seller_name_company}
                                            </h2>
                                            <div className="delivery-options">
                                                {/* Delivery options */}
                                                <button 
                                                    className={`delivery-option ${deliveryType === 'DHL' ? 'selected' : ''}`}
                                                    value="DHL"
                                                    type="button"
                                                    onClick={() => setDeliveryType("DHL")}
                                                >
                                                    <img
                                                        src={logos.dhl}
                                                        alt="DHL"
                                                        className="delivery-logo"
                                                    />
                                                    DHL
                                                </button>
                                                <button 
                                                    className={`delivery-option ${deliveryType === 'DPD' ? 'selected' : ''}`}
                                                    value="DPD"
                                                    type="button"
                                                    onClick={() => setDeliveryType("DPD")}
                                                >
                                                    <img
                                                        src={logos.dpd}
                                                        alt="DPD"
                                                        className="delivery-logo"
                                                    />
                                                    DPD
                                                </button>
                                                <button 
                                                    className={`delivery-option ${deliveryType === 'FedEx' ? 'selected' : ''}`}
                                                    value="FedEx"
                                                    type="button"
                                                    onClick={() => setDeliveryType("FedEx")}
                                                >
                                                    <img
                                                        src={logos.fedex}
                                                        alt="FedEx"
                                                        className="delivery-logo"
                                                    />
                                                    FedEx
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="payment-cart">
                        <h1>Metoda płatności</h1>
                        <div className="payment-options">
                        <button
                                className={`payment-option ${paymentType === 'PayU' ? 'selected' : ''}`}
                                value="payu"
                                type="button"
                                onClick={() => setPaymentType("PayU")}
                            >
                                <img
                                    src={logos.payu}
                                    alt="PayU"
                                    className="payment-logo"
                                />
                                PayU
                            </button>
                            <button
                                className={`payment-option ${paymentType === 'BLIK' ? 'selected' : ''}`}
                                value="blik"
                                type="button"
                                onClick={() => setPaymentType("BLIK")}
                            >
                                <img
                                    src={logos.blik}
                                    alt="BLIK"
                                    className="payment-logo"
                                />
                                BLIK
                            </button>
                            
                            {/* //Cash */}
                            <button
                                className={`payment-option ${paymentType === 'Gotówka' ? 'selected' : ''}`}
                                value="cash"
                                type="button"
                                onClick={() => setPaymentType("Gotówka")}
                            >
                                <img
                                    src="https://logo.clearbit.com/cash.com"
                                    alt="cash"
                                    className="payment-logo"
                                />
                                Płatność za pobraniem
                            </button>

                        </div>
                    </div>
                </div>
                <div className="right-container">
                    <div className="summary-cart">
                        <h1>Podsumowanie</h1>
                        <div className="summary-cart-item">
                            <p>Wartość produktów </p>
                            <p>{totalProductsPrice} zł</p>
                        </div>
                        <div className="summary-cart-item border-bottom">
                            <p>Dostawa</p>
                            <p>{totalDeliveryPrice} zł</p>
                        </div>
                        <div className="summary-cart-item">
                            <p>Razem</p>
                            <p className="total-price">
                                {totalProductsPrice + totalDeliveryPrice} zł
                            </p>
                        </div>
                        <button
                            className="buy-and-pay-button"
                            onClick={handleBuyAndPayClick}
                        >
                            Kupuję i Płacę
                        </button>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
