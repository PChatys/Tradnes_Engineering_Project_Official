import React, { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import axios from "axios";
import Navbar from "@/Components/Navbar";
import SellerShopNav from "../Pages/Profile/Partials/SellerShopNav";
import RatingForm from "./Profile/Partials/SellerShopPartials/RatingForm";
import RatingItem from "./Profile/Partials/SellerShopPartials/RatingItem";
import SellerRating from "@/Components/SellerRating";
import "../../css/SellerShop.css";

export default function SellerOpinions({ seller_id }) {
    const { auth } = usePage().props;
    const [opinions, setOpinions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [ratingData, setRatingData] = useState({});

    // Fetch opinions for the seller
    const fetchOpinions = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                `/api/rating_sellers/show_seller/${seller_id}`
            );
            setOpinions(response.data.data || []);
            setRatingData(response.data.ratingData || {});
        } catch (error) {
            console.error("Error fetching seller opinions:", error);
            setError("Błąd podczas pobierania opinii.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOpinions();
    }, [seller_id]);

    const refreshData = () => {
        fetchOpinions(); // Refresh opinions after submitting a new one
    };

    if (loading) {
        return (
            <>
                <Navbar user={auth.user} />
                <p>Ładowanie opinii...</p>
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navbar user={auth.user} />
                <p>{error}</p>
            </>
        );
    }

    return (
        <>
            <Navbar user={auth.user} />
            <SellerShopNav user={auth.user} seller_id={seller_id} />
            <div className="seller-shop-container">
                <div className="side-panel-container">
                    <SellerRating sellerId={seller_id} />
                </div>

                <div className="products-page">
                    <div className="opinions-container">
                        <h1>Opinie sprzedawcy</h1>
                        <RatingForm
                            sellerId={seller_id}
                            auth={auth}
                            refreshData={refreshData}
                        />
                        {opinions.length === 0 ? (
                            <p>Brak opinii do wyświetlenia.</p>
                        ) : (
                            <ul className="rating-list">
                                {opinions.map((opinion) => (
                                    <RatingItem
                                        key={opinion.id}
                                        rating={opinion}
                                    />
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
