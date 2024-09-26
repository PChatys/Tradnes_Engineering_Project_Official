import React, { useEffect, useState } from "react";
import { usePage } from "@inertiajs/react";
import { Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import "../../css/ProductDetail.css";
import RatingForm from "@/Components/ProductDetailComponents/RatingForm";
import RatingList from "@/Components/ProductDetailComponents/RatingList";
import SellerRating from "@/Components/SellerRating";
import {
    fetchProductData,
    fetchRatingsData,
} from "@/Components/ProductDetailComponents/api";
import axios from "axios";
import SuccessPanel from "@/Components/ProductDetailComponents/SuccessPanel"; // Import the SuccessPanel

export default function ProductDetail({ auth }) {
    const { productId } = usePage().props;
    const [product, setProduct] = useState(null);
    const [ratings, setRatings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1); // Default quantity is 1
    const [error, setError] = useState(null);
    const [showSuccessPanel, setShowSuccessPanel] = useState(false);

    const fetchProduct = async () => {
        try {
            const data = await fetchProductData(productId);
            setProduct(data);
        } catch (error) {
            console.error("Error fetching product:", error);
            setError("Error fetching product details");
        }
    };

    const fetchRatings = async () => {
        try {
            const data = await fetchRatingsData(productId);
            setRatings(data);
        } catch (error) {
            console.error("Error fetching ratings:", error);
            setError("Error fetching ratings");
        }
    };

    const refreshData = async () => {
        await fetchProduct();
        await fetchRatings();
        setLoading(false);
    };

    useEffect(() => {
        refreshData();
    }, [productId]);

    const addToCart = async () => {
        if (!auth.user) {
            alert("Aby dodawać produkty do koszyka musisz być zalogowany.");
            return;
        }

        try {
            const response = await axios.post("/api/basket/add", {
                user_id: auth.user.id,
                product_id: productId,
                quantity: quantity, // Use the selected quantity
            });

            if (response.data.success) {
                setShowSuccessPanel(true); // Show the success panel
            } else {
                alert("Nie udało się dodać produktu do koszyka.");
            }
        } catch (error) {
            console.error("Error adding to cart:", error);
            alert("Wystąpił błąd podczas dodawania produktu do koszyka.");
        }
    };

    const handleClosePanel = () => {
        setShowSuccessPanel(false);
    };

    const handleContinueShopping = () => {
        handleClosePanel(); // Close the panel
    };

    const handleGoToCart = () => {
        window.location.href = route("cart");
    };

    if (loading) {
        return (
            <>
                <Navbar user={auth.user} />
                <p>Ładowanie...</p>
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

    const sellerCompanyName = product.seller?.company?.name || "Nieznana firma";

    return (
        <>
            <Navbar user={auth.user} />
            <div className="product-detail">
                <div className="product-detail-wrapper-left">
                    <div className="product-detail-container">
                        <div className="product-detail-page">
                            <h1 className="product-detail-name">
                                {product.name}
                            </h1>
                            <img
                                src={
                                    //product.image_products[0]?.path ||
                                    "/images/digital-picture.png"
                                }
                                alt={product.name}
                                className="product-detail-image"
                            />

                            <p className="product-detail-condition">
                                Stan: {product.condition}
                            </p>
                            <p className="product-detail-description">
                                {product.description}
                            </p>
                            <p className="product-detail-category">
                                Kategoria: {product.category.name}
                            </p>
                        </div>
                    </div>

                    <div className="ratings-section">
                        <h2 className="ratings-section-title">
                            Opinie o produkcie
                        </h2>
                        {auth.user ? (
                            <RatingForm
                                productId={productId}
                                auth={auth}
                                refreshData={refreshData}
                            />
                        ) : (
                            <p className="login-message">
                                Musisz być zalogowany, aby dodać opinię.
                            </p>
                        )}
                        <RatingList ratings={ratings} />
                    </div>
                </div>

                <div className="product-detail-wrapper-right">
                    <div className="purchase-panel-container">
                        <div className="product-detail-panel">
                            <p className="product-detail-seller">
                                Od: {sellerCompanyName}
                            </p>
                            <p className="product-detail-price">
                                {product.price} zł
                            </p>
                            <p className="product-detail-quantity">
                                Ilość: {product.quantity}
                            </p>
                            <div className="quantity-selector">
                                <button
                                    className="quantity-button"
                                    onClick={() =>
                                        setQuantity(Math.max(1, quantity - 1))
                                    }
                                >
                                    -
                                </button>
                                <input
                                    type="text"
                                    className="quantity-input"
                                    value={quantity}
                                    min="1"
                                    readOnly
                                />
                                <button
                                    className="quantity-button"
                                    onClick={() =>
                                        setQuantity((prevQuantity) =>
                                            Math.min(
                                                prevQuantity + 1,
                                                product.quantity // Prevent exceeding stock
                                            )
                                        )
                                    }
                                >
                                    +
                                </button>
                            </div>
                            <button className="buy-now-button">
                                Kup Teraz
                            </button>
                            <button
                                className="add-to-cart-button"
                                onClick={addToCart}
                            >
                                Dodaj do Koszyka
                            </button>
                        </div>
                    </div>

                    <div className="company-panel-container">
                        <div className="company-detail-panel">
                            <p className="seller-name">
                                {sellerCompanyName} | firma
                            </p>
                            <div className="detail-seller-rating">
                                <SellerRating
                                    sellerId={product.seller.seller_id}
                                />
                            </div>
                            <button className="category-products-button">
                                <Link
                                    href={route("seller.shop", {
                                        categoryId:
                                            product.category.category_id,
                                        sellerId: product.seller.seller_id,
                                    })}
                                >
                                    Inne przedmioty sprzedającego z kategorii{" "}
                                    {product.category.name}
                                </Link>
                            </button>
                            <button className="all-products-button">
                                <Link
                                    href={route("seller.shop", {
                                        sellerId: product.seller.seller_id,
                                    })}
                                >
                                    Wszystkie przedmioty sprzedającego
                                </Link>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {showSuccessPanel && (
                <SuccessPanel
                    item={{
                        name: product.name,
                        image: null, //product.image_products[0]?.path,
                        price: product.price,
                        quantity: quantity,
                    }}
                    onClose={handleClosePanel}
                    onContinueShopping={handleContinueShopping}
                    onGoToCart={handleGoToCart}
                />
            )}
        </>
    );
}
