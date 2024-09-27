import React, { useState, useEffect } from "react";
import { usePage, Link } from "@inertiajs/react";
import axios from "axios";
import Navbar from "@/Components/Navbar";
import SellerShopNav from "../../../resources/js/Pages/Profile/Partials/SellerShopNav";
import SellerRating from "@/Components/SellerRating";
import "../../css/SellerShop.css";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Loading from "@/Components/Loading";

export default function SellerShop({ sellerId }) {
    const { auth } = usePage().props;
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });

    // Retrieve sellerId from localStorage if not passed in as a prop
    const sellerIdFromStorage = sellerId || localStorage.getItem("sellerId");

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

    if (loading) {
        return (
            <>
                <Navbar user={auth.user} />
                <Loading />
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
            <SellerShopNav sellerId={sellerIdFromStorage} />
            <div className="seller-shop-container">
                <div className="side-panel-container">
                    <SellerRating sellerId={sellerIdFromStorage} />
                    <div className="seller-filters">Filtry</div>
                </div>

                <div className="products-page">
                    <div className="product-grid">
                        {products.length === 0 ? (
                            <p>Brak produktów do wyświetlenia.</p>
                        ) : (
                            products.map((product) => (
                                <div
                                    key={product.product_id}
                                    className="product-card"
                                >
                                    <Link
                                        href={`/products/${product.product_id}`}
                                        className="product-card-link"
                                    >
                                        <div className="product-card-content">
                                            <div className="product-image-container">
                                                <img
                                                    src={
                                                        product
                                                            .image_products?.[0]
                                                            ?.path ||
                                                        "/images/digital-picture.png"
                                                    }
                                                    alt={product.name}
                                                    className="product-image"
                                                />
                                            </div>
                                            <h2 className="product-name">
                                                {product.name}
                                            </h2>
                                            <p className="product-price">
                                                {product.price} zł
                                            </p>
                                        </div>
                                    </Link>
                                </div>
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
        </>
    );
}
