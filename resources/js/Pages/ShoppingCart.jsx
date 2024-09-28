import React, { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import axios from "axios";
import "../../css/ShoppingCart.css"; // Import the CSS file
import Loading from "@/Components/Loading";

export default function ShoppingCart({ auth }) {
    const { userId } = usePage().props;
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch user's cart and product details when the component mounts
    const fetchCart = async () => {
        if (!userId) {
            console.error("User ID is not defined.");
            return;
        }
        setLoading(true);
        try {
            const cartResponse = await axios.get(
                `/api/basket/show_by_user_id/${userId}`
            );
            const cartItems = cartResponse.data;

            // Get product details for each item in your cart
            const productDetailsPromises = cartItems.map(async (item) => {
                const productResponse = await axios.get(
                    `/api/products/${item.product_id}`
                );
                return {
                    ...item,
                    product: productResponse.data,
                };
            });

            const cartWithProductDetails = await Promise.all(
                productDetailsPromises
            );
            setCart(cartWithProductDetails);
        } catch (error) {
            console.error("Error fetching cart:", error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchCart();
    }, [userId]);

    // Update product quantity in cart
    const updateCart = async (basketItemId, newQuantity) => {
        try {
            await axios.put(
                `/api/basket/update/${basketItemId}`,
                {
                    id: basketItemId,
                    quantity: newQuantity,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            // Fetch updated cart to check if it's empty
            const updatedCartResponse = await axios.get(
                `/api/basket/show_by_user_id/${userId}`
            );
            const updatedCartItems = updatedCartResponse.data;

            if (updatedCartItems.length === 0) {
                // Delete the basket if it's empty
                await axios.delete(`/api/basket/delete/${userId}`);
            }

            // Reload the page after updating the cart
            window.location.reload(); // This will refresh the page to show the updated cart
        } catch (error) {
            if (error.response) {
                console.error("Server responded with:", error.response.data);
                alert(error);
            } else {
                console.error("Error updating cart:", error);
                alert(error);
            }
        }
    };

    // Set product quantity to 0
    const removeFromCart = async (basketItemId) => {
        try {
            await updateCart(basketItemId, 0); // Setting the quantity to 0 removes the product from the cart
        } catch (error) {
            console.error("Error removing from cart:", error);
        }
    };

    if (loading) {
        return (
            <>
                <Navbar user={auth.user} />
                <Loading />
            </>
        );
    }

    return (
        <>
            <Navbar user={auth.user} />
            <div className="shopping-cart-container">
                <div className="shopping-cart">
                    {cart.length === 0 ? (
                        <p className="empty-cart">Koszyk jest pusty</p>
                    ) : (
                        <>
                            <h1 className="shopping-cart-title">Koszyk</h1>
                            <ul className="cart-items">
                                {cart.map((item) => (
                                    <li key={item.id} className="cart-item">
                                        <img
                                            className="cart-item-image"
                                            src={"/images/digital-picture.png"}
                                            alt={item.product.name}
                                        />
                                        <div className="cart-item-details">
                                            <h2 className="cart-item-name">
                                                {item.product.name}
                                            </h2>
                                            <p className="cart-item-price">
                                                Cena: {item.product.price} zł
                                            </p>
                                            <div className="cart-item-controls">
                                                <div className="cart-item-quantity">
                                                    <button
                                                        className="quantity-button"
                                                        onClick={() =>
                                                            updateCart(
                                                                item.id,
                                                                item.quantity -
                                                                    1
                                                            )
                                                        }
                                                    >
                                                        -
                                                    </button>
                                                    <span className="quantity">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        className="quantity-button"
                                                        onClick={() =>
                                                            updateCart(
                                                                item.id,
                                                                item.quantity +
                                                                    1
                                                            )
                                                        }
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                                <div className="cart-item-actions">
                                                    <button
                                                        className="cart-action-button"
                                                        onClick={() =>
                                                            removeFromCart(
                                                                item.id
                                                            )
                                                        }
                                                    >
                                                        Usuń
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
                <div className="shopping-cart-panel">
                    {cart.length > 0 && (
                        <div className="checkout-container">
                            <button className="checkout-button">
                                Pokaż podsumowanie
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
}
