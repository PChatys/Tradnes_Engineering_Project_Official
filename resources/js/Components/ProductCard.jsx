import React, { useState } from "react";
import { Link } from "@inertiajs/react";
import ProductRating from "@/Components/ProductRating";
import useInView from "@/Hooks/useInView";
import axios from "axios";
import "../../css/ProductCard.css";
import SuccessPanel from "@/Components/ProductDetailComponents/SuccessPanel";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";

const ProductCard = ({ product, auth }) => {
    const [ref, isInView] = useInView();
    const [showCartIcon, setShowCartIcon] = useState(false);
    const [showSuccessPanel, setShowSuccessPanel] = useState(false);

    const addToCart = async () => {
        if (!auth.user) {
            alert("Aby dodawać produkty do koszyka musisz być zalogowany.");
            return;
        }

        try {
            const response = await axios.post("/api/basket/add", {
                user_id: auth.user.id,
                product_id: product.product_id,
                quantity: 1,
            });

            if (response.data.success) {
                setShowSuccessPanel(true);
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

    return (
        <>
            <div
                className="product-card"
                key={product.product_id}
                ref={ref}
                onMouseEnter={() => setShowCartIcon(true)} // Show cart icon on hover
                onMouseLeave={() => setShowCartIcon(false)} // Hide cart icon on leave
            >
                <Link href={`/products/${product.product_id}`}>
                    <div className="product-card-content">
                        <div className="product-image-container">
                            <img
                                src={
                                    product.image_product?.[0]?.path ||
                                    "../../images/digital-picture.png"
                                }
                                alt={product.name || "Product image"}
                                className="product-image"
                                
                            />
                        </div>
                        <h2 className="product-name">{product.name}</h2>
                        <p className="product-price">{product.price} zł</p>
                        {isInView && (
                            <ProductRating productId={product.product_id} />
                        )}
                    </div>
                </Link>

                {showCartIcon && ( // Conditionally render cart icon
                    <div className="cart-icon-container">
                        <button onClick={addToCart}>
                            <FontAwesomeIcon
                                icon={faShoppingCart}
                                className="cart-icon"
                            />
                        </button>
                    </div>
                )}
            </div>
            {showSuccessPanel && (
                <SuccessPanel
                    item={{
                        name: product.name,
                        image: product.image_products?.[0]?.path || null,
                        price: product.price,
                        quantity: 1,
                    }}
                    onClose={handleClosePanel}
                    onContinueShopping={handleContinueShopping}
                    onGoToCart={handleGoToCart}
                />
            )}
        </>
    );
};

export default ProductCard;
