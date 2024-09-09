import React, { useEffect, useState } from "react";
import { usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import "../../css/ProductDetail.css";
import RatingForm from "@/Components/ProductDetailComponents/RatingForm";
import RatingList from "@/Components/ProductDetailComponents/RatingList";
import {
    fetchProductData,
    fetchRatingsData,
} from "@/Components/ProductDetailComponents/api";

export default function ProductDetail({ auth }) {
    const { productId } = usePage().props;
    const [product, setProduct] = useState(null);
    const [ratings, setRatings] = useState([]);

    const fetchProduct = async () => {
        try {
            const data = await fetchProductData(productId);
            setProduct(data);
        } catch (error) {
            console.error("Error fetching product:", error);
        }
    };

    const fetchRatings = async () => {
        try {
            const data = await fetchRatingsData(productId);
            setRatings(data);
        } catch (error) {
            console.error("Error fetching ratings:", error);
        }
    };

    const refreshData = async () => {
        await fetchProduct();
        await fetchRatings();
    };

    useEffect(() => {
        refreshData();
    }, [productId]);

    if (!product)
        return (
            <>
                <Navbar user={auth.user} />
                <p>Ładowanie...</p>
            </>
        );

    const sellerCompanyName = product.seller?.company?.name || "Nieznana firma";

    return (
        <>
            <Navbar user={auth.user} />
            <div className="product-detail">
                <div className="product-detail-wrapper-left">
                    <div className="product-detail-container">
                        <div className="product-detail-page">
                            <img
                                src={
                                    //product.image_products[0]?.path ||
                                    "/images/digital-picture.png"
                                }
                                alt={product.name}
                                className="product-detail-image"
                            />
                            <h1 className="product-detail-name">
                                {product.name}
                            </h1>
                            <p className="product-detail-price">
                                {product.price} zł
                            </p>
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
                            <p className="product-detail-quantity">
                                Ilość: {product.quantity}
                            </p>
                            <button className="buy-now-button">
                                Kup Teraz
                            </button>
                            <button className="add-to-cart-button">
                                Dodaj do Koszyka
                            </button>
                        </div>
                    </div>

                    <div className="company-panel-container">
                        <div className="company-detail-panel">
                            <p className="seller-name">
                                {sellerCompanyName} | firma
                            </p>
                            <p className="seller-rating">rating</p>
                            <button className="category-products-button">
                                Inne przedmioty sprzedającego z kategorii{" "}
                                {product.category.name}
                            </button>
                            <button className="all-products-button">
                                Wszystkie przedmioty sprzedającego
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
