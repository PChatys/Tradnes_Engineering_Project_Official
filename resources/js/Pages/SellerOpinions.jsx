import React, { useState, useEffect, useRef } from "react";
import { usePage } from "@inertiajs/react";
import axios from "axios";
import Navbar from "@/Components/Navbar";
import SellerShopNav from "../Pages/Profile/Partials/SellerShopNav";
import RatingForm from "./Profile/Partials/SellerShopPartials/RatingForm";
import RatingItem from "./Profile/Partials/SellerShopPartials/RatingItem";
import SellerRating from "@/Components/SellerRating";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import "../../css/SellerShop.css";

export default function SellerOpinions({ seller_id }) {
    const { auth } = usePage().props;
    const [opinions, setOpinions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [ratingData, setRatingData] = useState({});
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });

    const opinionsListRef = useRef(null);

    // Fetch opinions for the seller with pagination
    const fetchOpinions = async (page = 1) => {
        setLoading(true);
        try {
            const response = await axios.get(
                `/api/rating_sellers/show_seller/${seller_id}?page=${page}`
            );
            setOpinions(response.data.data || []);
            setRatingData(response.data.ratingData || {});
            setPagination({
                current_page: response.data.current_page,
                last_page: response.data.last_page,
                total: response.data.total,
            });
        } catch (error) {
            console.error("Error fetching seller opinions:", error);
            setError("Błąd podczas pobierania opinii.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOpinions(); // Fetch opinions for the initial page load
    }, [seller_id]);

    const refreshData = () => {
        fetchOpinions(pagination.current_page); // Refresh opinions after submitting a new one
    };

    // Handle page change
    const handlePageChange = (event, value) => {
        fetchOpinions(value); // Fetch opinions for the selected page
    };

    // Scroll to the opinions list whenever opinions change
    useEffect(() => {
        if (opinionsListRef.current) {
            opinionsListRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [opinions]); // This will run every time opinions change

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
                            <ul className="rating-list" ref={opinionsListRef}>
                                {opinions.map((opinion) => (
                                    <RatingItem
                                        key={opinion.id}
                                        rating={opinion}
                                    />
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Pagination for opinions */}
                    {pagination.total > 0 && (
                        <div className="pagination-container">
                            <Stack spacing={2} className="pagination">
                                <Pagination
                                    count={pagination.last_page}
                                    page={pagination.current_page}
                                    onChange={handlePageChange}
                                    shape="rounded"
                                    variant="outlined"
                                    sx={{
                                        "& .MuiPaginationItem-root": {
                                            backgroundColor:
                                                "rgb(238, 238, 238)",
                                            color: "black",
                                        },
                                        "& .MuiPaginationItem-root.Mui-selected":
                                            {
                                                backgroundColor:
                                                    "rgb(88, 88, 88)",
                                                color: "black",
                                            },
                                        "& .MuiPaginationItem-root:hover": {
                                            backgroundColor:
                                                "rgba(255, 255, 255, 0.1)",
                                        },
                                    }}
                                />
                            </Stack>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
