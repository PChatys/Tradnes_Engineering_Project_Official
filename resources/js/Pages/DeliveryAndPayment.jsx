import React from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import RecipientCart from "@/Pages/Profile/Partials/DeliveryAndPaymentPartials/RecipientCart";
import "../../css/DeliveryAndPayment.css";
//import Loading from "@/Components/Loading";

export default function DeliveryAndPayment({ auth }) {
    //const [loading, setLoading] = useState(true);

    /*
    if (loading) {
        return (
            <>
                <Navbar user={auth.user} />
                <Loading />
            </>
        );
    }
        */

    return (
        <>
            <Navbar user={auth.user} />
            <div className="DeliveryAndPayment-container">
                <div className="left-container">
                    <RecipientCart userId={auth.user.id} />
                    <div className="delivery-cart">
                        <h1>Metody dostawy</h1>
                    </div>
                    <div className="payment-cart">
                        <h1>Metoda płatności</h1>
                    </div>
                </div>
                <div className="right-container">
                    <div className="summary-cart">
                        <h1>Podsumowanie</h1>
                        <p>Wartość produktów</p>
                        <p>Dostawa</p>
                        <p>Razem</p>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
