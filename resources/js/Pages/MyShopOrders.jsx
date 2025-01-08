import React, { useState, useEffect } from "react";
import axios from "axios";
import Footer from "@/Components/Footer";
import MyShopNavbar from "./Profile/Partials/MyShopPartials/MyShopNavbar";
import PaginationComponent from "@/Components/PaginationComponent";
import Loading from "@/Components/Loading";
import MyShopNavigation from "./Profile/Partials/MyShopPartials/MyShopNavigation";
import "../../css/MyShop.css";

export default function MyShopOrders({ auth }) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });
    const [sellerId, setSellerId] = useState(null);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchSellerInfo = async () => {
            setLoading(true);
            try {
                const response = await axios.get(
                    `/api/sellers/show?user_id=${auth.user.id}`
                );
                if (response.data.success && response.data.seller) {
                    setSellerId(response.data.seller.seller_id);
                } else {
                    setError("Nie znaleziono sprzedawcy.");
                }
            } catch (error) {
                console.error("Failed to fetch seller information:", error);
                setError("Błąd podczas pobierania informacji o sprzedawcy.");
            } finally {
                setLoading(false);
            }
        };

        if (auth.user?.id) {
            fetchSellerInfo();
        }
    }, [auth.user.id]);

    // Fetch orders only when sellerId is not null
    useEffect(() => {
        const fetchOrders = async (page = 1) => {
            if (!sellerId) return;

            try {
                setLoading(true);
                const response = await axios.get(
                    `/api/order_details/seller?seller_id=${sellerId}&page=${page}`
                );
                if (response.data.success === false) {
                    setOrders([]);
                    setError("Brak zamówień");
                    return;
                }

                if (response.data && Array.isArray(response.data.data)) {
                    setOrders(response.data.data);
                    setPagination({
                        current_page: response.data.current_page,
                        last_page: response.data.last_page,
                        total: response.data.total,
                    });
                } else {
                    setOrders([]);
                    setError("Wystąpił błąd podczas ładowania zamówień.");
                }
            } catch (error) {
                console.error("Error fetching orders:", error);
                setError(
                    "Wystąpił błąd podczas ładowania zamówień. Spróbuj ponownie później."
                );
                setOrders([]);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders(pagination.current_page);
    }, [sellerId, pagination.current_page]);

    const handlePageChange = (event, pageNumber) => {
        setCurrentPage(pageNumber); // Update the current page state
    };

    if (loading) {
        return (
            <>
                <MyShopNavbar user={auth.user} sellerId={sellerId} />
                <div className="myshop-container">
                    <MyShopNavigation sellerId={sellerId} />
                    <div className="myshop-right-container">
                        <div className="myshop-rating-list">
                            <Loading />
                        </div>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    if (error) {
        return (
            <>
                <MyShopNavbar user={auth.user} sellerId={sellerId} />
                <div className="myshop-container">
                    <MyShopNavigation sellerId={sellerId} />
                    <div className="myshop-right-container">
                        <div className="myshop-rating-list">
                            <p>{error}</p>
                        </div>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <MyShopNavbar user={auth.user} sellerId={sellerId} />
            <div className="myshop-container">
                <MyShopNavigation sellerId={sellerId} />
                <div className="myshop-right-container">
                    <div className="myshop-orders-list">
                        <h1>Zamówienia</h1>
                        <PaginationComponent
                            currentPage={currentPage}
                            totalPages={totalPages}
                            handlePageChange={handlePageChange}
                        />
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
