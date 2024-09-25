import React, { useState, useEffect } from "react";
import { usePage, Link } from "@inertiajs/react";
import axios from "axios";
import Navbar from "@/Components/Navbar";
import SellerShopNav from "../../../resources/js/Pages/Profile/Partials/SellerShopNav";
import SellerRating from "@/Components/SellerRating";
import "../../css/SellerShop.css";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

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

    const fetchProducts = async (page = 1) => {
        setLoading(true);
        try {
            const response = await axios.get(
                `/api/products/list_seller/${sellerId}?page=${page}`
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
    }, [sellerId]);

    const handlePageChange = (event, value) => {
        fetchProducts(value);
    };

    if (loading) {
        return (
            <>
                <Navbar user={auth.user} />
                <p>Ładowanie produktów...</p>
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
            <SellerShopNav user={auth.user} sellerId={sellerId} />
            <div className="seller-shop-container">
                <div className="side-panel-container">
                    <SellerRating sellerId={sellerId} />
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
                                            <img
                                                src={
                                                    product.image_products?.[0]
                                                        ?.path ||
                                                    "/images/digital-picture.png"
                                                }
                                                alt={product.name}
                                                className="product-image"
                                            />
                                            <h2 className="product-name">
                                                {product.name}
                                            </h2>
                                            <p className="product-price">
                                                Cena: {product.price} zł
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
                            />
                        </Stack>
                    </div>
                </div>
            </div>
        </>
    );
}
