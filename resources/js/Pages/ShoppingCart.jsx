import React, { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import axios from "axios";
import "../../css/ShoppingCart.css"; // Import the CSS file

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
            // Fetch the cart
            const cartResponse = await axios.get(
                `/api/basket/show_by_user_id/${userId}`
            );
            const cartItems = cartResponse.data;

            // Fetch product details for each item in the cart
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

    // Add product to cart
    const addToCart = async (productId, quantity) => {
        if (!userId) {
            console.error("User ID is not defined.");
            return;
        }
        try {
            const response = await axios.post(`/api/basket/add`, {
                user_id: userId,
                product_id: productId,
                quantity: quantity,
            });
            //alert(response.data.message);
            fetchCart(); // Refresh cart after adding product
        } catch (error) {
            console.error("Error adding to cart:", error);
        }
    };

    // Update product quantity in cart
    const updateCart = async (basketItemId, newQuantity) => {
        try {
            await axios.put(`/api/basket/update/${basketItemId}`, {
                quantity: newQuantity,
            });

            // Fetch updated cart to check if it's empty
            const updatedCartResponse = await axios.get(
                `/api/basket/show_by_user_id/${userId}`
            );
            const updatedCartItems = updatedCartResponse.data;

            if (updatedCartItems.length === 0) {
                // Delete the basket if it's empty
                await axios.delete(
                    `/api/basket/destroy_session_shopping_by_user_id/${userId}`
                );
            }

            fetchCart(); // Refresh cart after updating quantity
        } catch (error) {
            console.error("Error updating cart:", error);
        }
    };

    // Set product quantity to 0
    const removeFromCart = async (basketItemId) => {
        try {
            await updateCart(basketItemId, 0); // Set quantity to 0
        } catch (error) {
            console.error("Error removing from cart:", error);
        }
    };

    if (loading)
        return (
            <>
                <Navbar user={auth.user} />
                <p className="loading">Ładowanie koszyka...</p>
            </>
        );

    return (
        <>
            <Navbar user={auth.user} />
            <div className="shopping-cart">
                <h1 className="shopping-cart-title">Koszyk</h1>
                {cart.length === 0 ? (
                    <p className="empty-cart">Koszyk jest pusty</p>
                ) : (
                    <ul className="cart-items">
                        {cart.map((item) => (
                            <li key={item.id} className="cart-item">
                                <img
                                    className="cart-item-image"
                                    src={
                                        //item.product.image_product[0]?.path ||
                                        "/images/digital-picture.png"
                                    }
                                    alt={item.product.name}
                                />
                                <div className="cart-item-details">
                                    <h2 className="cart-item-name">
                                        {item.product.name}
                                    </h2>
                                    <p className="cart-item-price">
                                        Cena: {item.product.price} zł
                                    </p>
                                    <div className="cart-item-quantity">
                                        <button
                                            className="quantity-button"
                                            onClick={() =>
                                                updateCart(
                                                    item.id,
                                                    item.quantity - 1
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
                                                    item.quantity + 1
                                                )
                                            }
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                                <div className="cart-item-actions">
                                    <button
                                        className="cart-action-button"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        Usuń
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
                {cart.length > 0 && (
                    <div className="checkout-container">
                        <button className="checkout-button">
                            Przejdź do płatności
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
