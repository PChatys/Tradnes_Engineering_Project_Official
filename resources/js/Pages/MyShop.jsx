import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../css/MyShop.css";
import Footer from "@/Components/Footer";
import ProductList from "@/Pages/Profile/Partials/MyShopPartials/ProductList";
import MyShopNav from "./Profile/Partials/MyShopPartials/MyShopNav";
import Loading from "@/Components/Loading";
import AddProduct from "@/Pages/Profile/Partials/MyShopPartials/AddProduct"; // Import modal

export default function MyShop({ auth }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false); // Modal state

    useEffect(() => {
        fetchProducts();
    }, [auth.user.id]);

    const fetchProducts = () => {
        axios
            .get(`/api/products/list_seller/${auth.user.id}`)
            .then((response) => {
                setProducts(response.data);
                setLoading(false);
            })
            .catch((err) => {
                setError("Failed to fetch products");
                setLoading(false);
            });
    };

    const handleAddProductClick = () => {
        setIsModalOpen(true);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
    };

    const handleProductAdded = () => {
        fetchProducts();
    };

    if (loading) {
        return <Loading />;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <>
            <MyShopNav user={auth.user} />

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
                    <div className="products-list">
                        {/* Render the list of products */}
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <AddProduct
                    auth={auth}
                    onClose={handleModalClose}
                    onProductAdded={handleProductAdded}
                />
            )}

            <Footer />
        </>
    );
}
