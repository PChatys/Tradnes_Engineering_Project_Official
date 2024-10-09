import React, { useState, useEffect, useRef } from "react";
import { usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import SellerShopNav from "./Profile/Partials/SellerShopPartials/SellerShopNav";
import RatingForm from "./Profile/Partials/SellerShopPartials/SellerRatingForm";
import SellerRating from "@/Components/SellerRating";
import SellerRatingList from "./Profile/Partials/SellerShopPartials/SellerRatingList";
import "../../css/SellerShop.css";

export default function SellerOpinions({ seller_id }) {
    const { auth } = usePage().props;
    const [currentPage, setCurrentPage] = useState(1);
    const opinionsListRef = useRef(null);

    // Scroll to the opinions list whenever opinions change
    useEffect(() => {
        if (opinionsListRef.current) {
            opinionsListRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [currentPage]);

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
                            auth={auth.user}
                            refreshData={() => setCurrentPage(1)}
                        />

                        <SellerRatingList
                            sellerId={seller_id}
                            currentPage={currentPage}
                            setCurrentPage={setCurrentPage}
                        />
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
