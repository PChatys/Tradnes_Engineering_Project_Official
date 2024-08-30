import React, { useEffect, useState } from "react";
import { usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import "../../css/ProductDetail.css";

export default function ProductDetail({ auth }) {
    const { productId } = usePage().props;
    const [product, setProduct] = useState(null);
    const [ratings, setRatings] = useState([]);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`/api/products/${productId}`);
                const data = await response.json();
                setProduct(data);
            } catch (error) {
                console.error("Error fetching product:", error);
            }
        };

        const fetchRatings = async () => {
            try {
                const response = await fetch(
                    `/api/rating_products/show_by_id_product/${productId}`
                );
                const data = await response.json();
                setRatings(data);
            } catch (error) {
                console.error("Error fetching ratings:", error);
            }
        };

        fetchProduct();
        fetchRatings();
    }, [productId]);

    if (!product)
        return (
            <>
                <Navbar user={auth.user} />
                <p>Ładowanie...</p>
            </>
        );

    return (
        <>
            <Navbar user={auth.user} />
            <div className="product-detail-wrapper">
                {/* Product Details */}
                <div className="product-detail-container">
                    <div className="product-detail-page">
                        <img
                            src={
                                product.image_products[0]?.path ||
                                "../../images/digital-picture.png"
                            }
                            alt={product.name}
                            className="product-detail-image"
                        />
                        <h1 className="product-detail-name">{product.name}</h1>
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

                {/* Purchase Panel */}
                <div className="purchase-panel-container">
                    <div className="product-detail-panel">
                        <p className="product-detail-quantity">
                            Ilość: {product.quantity}
                        </p>
                        <button className="buy-now-button">Kup Teraz</button>
                        <button className="add-to-cart-button">
                            Dodaj do Koszyka
                        </button>
                    </div>
                </div>

                {/* Ratings Section */}
                <div className="ratings-section">
                    <h2>Opinie</h2>
                    {ratings.length > 0 ? (
                        <ul className="ratings-list">
                            {ratings.map((rating) => (
                                <li key={rating.id} className="rating-item">
                                    <p>
                                        <strong>
                                            {rating.user.name_surname}
                                        </strong>
                                    </p>
                                    <p>Ocena: {rating.rating}</p>
                                    <p>{rating.content}</p>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>Brak opinii dla tego produktu.</p>
                    )}
                </div>
            </div>
        </>
    );
}
