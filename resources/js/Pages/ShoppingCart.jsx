import React, { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import axios from "axios";
import "../../css/ShoppingCart.css"; // Import the CSS file
import Loading from "@/Components/Loading";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

export default function ShoppingCart({ auth }) {
    const { userId } = usePage().props;
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalPrice, setTotalPrice] = useState(0); // State for total price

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
            const cartItemsGroupedBySeller = cartResponse.data;

            // Calculate total price of all items
            const total = cartItemsGroupedBySeller.reduce(
                (sum, sellerGroup) => {
                    return (
                        sum +
                        sellerGroup.products.reduce(
                            (groupSum, item) =>
                                groupSum + item.product.price * item.quantity,
                            0
                        )
                    );
                },
                0
            );
            setTotalPrice(total); // Set the total price in state

            setCart(cartItemsGroupedBySeller);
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
            await axios.put(`/api/basket/update`, {
                id: basketItemId,
                quantity: newQuantity,
            });

            // Update local cart state
            setCart(
                (prevCart) =>
                    prevCart
                        .map((sellerGroup) => {
                            const updatedProducts = sellerGroup.products.map(
                                (item) => {
                                    if (item.product.id === basketItemId) {
                                        // Update quantity if the product matches
                                        return {
                                            ...item,
                                            quantity: newQuantity,
                                        };
                                    }
                                    return item; // Return unchanged item
                                }
                            );

                            return {
                                ...sellerGroup,
                                products: updatedProducts.filter(
                                    (item) => item.quantity > 0
                                ), // Remove items with quantity 0
                            };
                        })
                        .filter(
                            (sellerGroup) => sellerGroup.products.length > 0
                        ) // Remove empty seller groups
            );
        } catch (error) {
            console.error("Error updating cart:", error);
            alert("Error updating cart");
        }
    };

    // Remove a product from the cart by setting its quantity to 0
    const removeFromCart = async (basketItemId) => {
        try {
            // Call updateCart to set the quantity to 0
            await updateCart(basketItemId, 0);

            // Update local cart state to remove the item
            setCart(
                (prevCart) =>
                    prevCart
                        .map((sellerGroup) => {
                            // Check if the seller group has the item
                            if (
                                sellerGroup.products.some(
                                    (item) => item.product.id === basketItemId
                                )
                            ) {
                                return {
                                    ...sellerGroup,
                                    products: sellerGroup.products.filter(
                                        (item) =>
                                            item.product.id !== basketItemId
                                    ),
                                };
                            }
                            return sellerGroup;
                        })
                        .filter(
                            (sellerGroup) => sellerGroup.products.length > 0
                        ) // Remove empty seller groups
            );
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
                {cart.length === 0 ? (
                    <div className="empty-cart">
                        <p className="empty-cart-text">Koszyk jest pusty</p>
                    </div>
                ) : (
                    <div className="shopping-cart">
                        <h1 className="shopping-cart-title">Koszyk</h1>
                        {cart.map((sellerGroup) => (
                            <div
                                key={sellerGroup.seller_id}
                                className="seller-group"
                            >
                                <h2 className="seller-name">
                                    Sprzedawca {sellerGroup.seller_id}
                                </h2>
                                <ul className="cart-items">
                                    {sellerGroup.products.map((item, index) => (
                                        <li key={index} className="cart-item">
                                            <img
                                                className="cart-item-image"
                                                src={
                                                    "/images/digital-picture.png"
                                                }
                                                alt={item.product.name}
                                            />
                                            <div className="cart-item-details">
                                                <h2 className="cart-item-name">
                                                    {item.product.name}
                                                </h2>
                                                <p className="cart-item-price">
                                                    Cena: {item.product.price}{" "}
                                                    zł
                                                </p>
                                                <div className="cart-item-controls">
                                                    <div className="cart-item-quantity">
                                                        <button
                                                            className="quantity-button"
                                                            onClick={() =>
                                                                updateCart(
                                                                    item.product
                                                                        .id,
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
                                                                    item.product
                                                                        .id,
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
                                                                    item.product
                                                                        .id
                                                                )
                                                            }
                                                        >
                                                            <FontAwesomeIcon
                                                                icon={faTrash}
                                                            />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                )}

                {cart.length === 0 ? (
                    <div className="empty-cart">
                        <img
                            src="/images/empty-cart.webp"
                            className="empty-cart-icon"
                        />
                    </div>
                ) : (
                    <div className="shopping-cart-panel">
                        <div className="checkout-container">
                            <div className="total-price-container">
                                <p className="total-price">
                                    Wartość produktów:
                                </p>
                                <p>{totalPrice} zł</p>
                            </div>
                            <button className="checkout-button">
                                Dostawa i płatność
                            </button>
                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </>
    );
}
