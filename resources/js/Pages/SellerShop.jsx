import React, { useState, useEffect } from "react";
import { usePage, Link } from "@inertiajs/react";
import axios from "axios";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import SellerShopNav from "./Profile/Partials/SellerShopPartials/SellerShopNav";
import SellerRating from "@/Components/SellerRating";
import ProductsNav from "@/Components/ProductsNav";
import "../../css/SellerShop.css";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Loading from "@/Components/Loading";
import ProductCard from "@/Components/ProductCard";

export default function SellerShop({ sellerId, sellerName }) {
    const { auth } = usePage().props;
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });

    // Retrieve sellerId from sessionStorage if not passed in as a prop
    const sellerIdFromStorage = sellerId || sessionStorage.getItem("sellerId");

    const fetchProducts = async (page = 1) => {
        setLoading(true);
        try {
            const response = await axios.get(
                `/api/products/list_seller/${sellerIdFromStorage}?page=${page}`
            );

            setProducts(response.data.data || []);
            setPagination({
                current_page: response.data.current_page,
                last_page: response.data.last_page,
                total: response.data.total,
            });
        } catch (error) {
            console.error("Error fetching products:", error);
            setError("Błąd podczas pobierania produktów.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [sellerIdFromStorage]);

    const handlePageChange = (event, value) => {
        fetchProducts(value);
    };

    const handleCategoryChange = (categoryId, categoryName) => {
        if (categoryId && categoryName) {
            window.location.href = `/produkty/${categoryId}/${categoryName}`;
        } else {
            window.location.href = `/produkty`;
        }
    };

    if (loading) {
        return (
            <>
                <Navbar user={auth.user} />
                <ProductsNav onCategoryChange={handleCategoryChange} />
                <Loading />
                <Footer />
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navbar user={auth.user} />
                <ProductsNav onCategoryChange={handleCategoryChange} />
                <p>{error}</p>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar user={auth.user} />
            <ProductsNav onCategoryChange={handleCategoryChange} />
            <SellerShopNav
                sellerId={sellerIdFromStorage}
                sellerName={sellerName}
            />
            <div className="seller-shop-container">
                <div className="side-panel-container">
                    <div className="seller-filters">Filtry</div>
                </div>

                <div className="products-page">
                    <div className="product-grid">
                        {products.length === 0 ? (
                            <p>Brak produktów do wyświetlenia.</p>
                        ) : (
                            products.map((product) => (
                                <ProductCard
                                    product={product}
                                    key={product.product_id}
                                />
                            ))
                        )}
                    </div>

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
                                        backgroundColor: "rgb(238, 238, 238)",
                                        color: "black",
                                    },
                                    "& .MuiPaginationItem-root.Mui-selected": {
                                        backgroundColor: "rgb(238, 238, 238)",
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
                </div>
            </div>
            <Footer />
        </>
    );
}
