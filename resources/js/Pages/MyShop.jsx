// src/Pages/Profile/MyShop.jsx

import React, { useState, useEffect } from "react";
import axios from "axios";
import Footer from "@/Components/Footer";
import MyShopNav from "./Profile/Partials/MyShopPartials/MyShopNav";
import Loading from "@/Components/Loading";
import AddProduct from "@/Pages/Profile/Partials/MyShopPartials/AddProduct";
import ProductsList from "@/Pages/Profile/Partials/MyShopPartials/ProductList";

export default function MyShop({ auth }) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [sellerId, setSellerId] = useState(null);

    // State to manage product refresh
    const [refreshProducts, setRefreshProducts] = useState(false);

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

        fetchSellerInfo();
    }, [auth.user.id]);

    const handleAddProductClick = () => {
        setIsModalOpen(true);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
    };

    const handleProductAdded = () => {
        setRefreshProducts((prev) => !prev); // Toggle the refresh state
        handleModalClose(); // Close the modal
    };

    if (loading) {
        return (
            <>
                <MyShopNav user={auth.user} sellerId={sellerId} />
                <Loading />
                <Footer />
            </>
        );
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <>
            <MyShopNav user={auth.user} sellerId={sellerId} />
            <div className="myshop-container">
                <div className="myshop-left-container">
                    <div className="navigation">
                        <button
                            className="myShop-link"
                            onClick={handleAddProductClick}
                        >
                            Dodaj Produkt
                        </button>
                    </div>
                </div>
                <div className="myshop-right-container">
                    <ProductsList
                        sellerId={sellerId}
                        refreshProducts={refreshProducts}
                    />
                </div>
            </div>
            {isModalOpen && (
                <AddProduct
                    auth={auth}
                    sellerId={sellerId}
                    onClose={handleModalClose}
                    onProductAdded={handleProductAdded}
                />
            )}
            <Footer />
        </>
    );
}
