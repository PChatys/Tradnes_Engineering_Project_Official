import React, { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import { Link } from "@inertiajs/react";
import DeliveryAndPaymentNavbar from "./Profile/Partials/DeliveryAndPaymentPartials/DeliveryAndPaymentNavbar";
import Footer from "@/Components/Footer";
import RecipientCart from "@/Pages/Profile/Partials/DeliveryAndPaymentPartials/RecipientCart";
import "../../css/DeliveryAndPayment.css";
import Loading from "@/Components/Loading";

export default function DeliveryAndPayment({ auth }) {
    const { userId } = usePage().props;
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState([]);
    const [totalProductsPrice, setTotalProductsPrice] = useState(0);
    const [totalDeliveryPrice, setTotalDeliveryPrice] = useState(0);
    const [totaPrice, setTotalPrice] = useState(0);
    const [deliveryAddress, setDeliveryAddress] = useState(null);
    const [deliveryType, setDeliveryType] = useState(null);
    const [paymentType, setPaymentType] = useState(null);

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

            // Calculate total price using the helper function
            const total = calculateTotalProductsPrice(cartItemsGroupedBySeller);
            setTotalProductsPrice(total); // Set the total price in state

            setCart(cartItemsGroupedBySeller);
        } catch (error) {
            console.error("Error fetching cart:", error);
        }
        setLoading(false);
    };

    // Helper function to calculate total price
    const calculateTotalProductsPrice = (cartItems) => {
        return cartItems.reduce((sum, sellerGroup) => {
            return (
                sum +
                sellerGroup.products.reduce(
                    (groupSum, item) =>
                        groupSum + item.product.price * item.quantity,
                    0
                )
            );
        }, 0);
    };

    useEffect(() => {
        fetchCart();
    }, [userId]);

    const handleBuyAndPayClick = async () => {
        if (!deliveryAddress) {
            console.error("No delivery address selected.");
            return;
        }
        try {
            const response = await axios.post("/api/order_details/add", {
                // Create order
                user_id: userId,
                name: deliveryAddress.name,
                surname: deliveryAddress.surname,
                phone_number: deliveryAddress.phone_number,
                street: deliveryAddress.street,
                house_number: deliveryAddress.house_number,
                apartment_number: deliveryAddress.apartment_number,
                city: deliveryAddress.city,
                zip_code: deliveryAddress.zip_code,
                company_name: deliveryAddress.company_name,
                NIP: deliveryAddress.NIP,
                delivery_type: deliveryType,
                // Create payment
                payment_type: paymentType,
                company: null,
                status: null,
            });
        } catch (error) {}
    };

    const formatProductNameToSlug = (name) => {
        return name
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w-]+/g, "");
    };

    const formatProductCount = (count) => {
        if (count === 1) return "1 produkt";
        if (count >= 2 && count <= 4) return `${count} produkty`;
        return `${count} produktów`;
    };

    const calculateSellerTotalPrice = (products) => {
        return products.reduce((total, item) => {
            return total + item.quantity * item.product.price;
        }, 0);
    };

    if (loading) {
        return (
            <>
                <DeliveryAndPaymentNavbar user={auth.user} />
                <Loading />
                <Footer />
            </>
        );
    }

    return (
        <>
            <DeliveryAndPaymentNavbar user={auth.user} />
            <div className="DeliveryAndPayment-container">
                <div className="left-container">
                    <RecipientCart
                        userId={auth.user.id}
                        deliveryAddress={deliveryAddress}
                        setDeliveryAddress={setDeliveryAddress}
                    />
                    <div className="delivery-cart">
                        <h1>Metody dostawy</h1>
                        <div className="delivery-products-container">
                            {cart.length === 0 ? (
                                console.error("Empty cart")
                            ) : (
                                <div className="seller-container">
                                    {cart.map((sellerGroup) => (
                                        <div
                                            key={sellerGroup.seller_id}
                                            className="seller-group"
                                        >
                                            <h2 className="seller-name">
                                                Przesyłka od:{" "}
                                                {
                                                    sellerGroup.seller_name_company
                                                }
                                            </h2>
                                            <div className="seller-products-count">
                                                <p>
                                                    {formatProductCount(
                                                        sellerGroup.products
                                                            .length
                                                    )}
                                                </p>
                                                <p>
                                                    {calculateSellerTotalPrice(
                                                        sellerGroup.products
                                                    )}{" "}
                                                    zł
                                                </p>
                                            </div>
                                            <ul className="cart-items">
                                                {sellerGroup.products.map(
                                                    (item, index) => (
                                                        <li
                                                            key={index}
                                                            className="cart-item"
                                                        >
                                                            <div className="cart-item-image-container">
                                                                <Link
                                                                    href={route(
                                                                        "product",
                                                                        {
                                                                            productName:
                                                                                formatProductNameToSlug(
                                                                                    item
                                                                                        .product
                                                                                        .name
                                                                                ),
                                                                            productId:
                                                                                item
                                                                                    .product
                                                                                    .product_id,
                                                                        }
                                                                    )}
                                                                >
                                                                    <img
                                                                        className="cart-item-image"
                                                                        src={
                                                                            item
                                                                                .product
                                                                                .image
                                                                                .path ||
                                                                            "../../images/digital-picture.png"
                                                                        }
                                                                        alt={
                                                                            item
                                                                                .product
                                                                                .name
                                                                        }
                                                                    />
                                                                </Link>
                                                            </div>
                                                            <div className="cart-item-details">
                                                                <Link
                                                                    href={route(
                                                                        "product",
                                                                        {
                                                                            productName:
                                                                                formatProductNameToSlug(
                                                                                    item
                                                                                        .product
                                                                                        .name
                                                                                ),
                                                                            productId:
                                                                                item
                                                                                    .product
                                                                                    .product_id,
                                                                        }
                                                                    )}
                                                                >
                                                                    <p className="cart-item-name">
                                                                        {
                                                                            item
                                                                                .product
                                                                                .name
                                                                        }
                                                                    </p>
                                                                </Link>
                                                                <p className="cart-item-price">
                                                                    {
                                                                        item.quantity
                                                                    }
                                                                    {" × "}
                                                                    {
                                                                        item
                                                                            .product
                                                                            .price
                                                                    }{" "}
                                                                    zł
                                                                </p>
                                                            </div>
                                                            <div className="cart-item-full-price">
                                                                {item.quantity *
                                                                    item.product
                                                                        .price}{" "}
                                                                zł
                                                            </div>
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                            <div className="delivery-type">
                                                <h2>Dostawa</h2>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="payment-cart">
                        <h1>Metoda płatności</h1>
                    </div>
                </div>
                <div className="right-container">
                    <div className="summary-cart">
                        <h1>Podsumowanie</h1>
                        <div className="summary-cart-item">
                            <p>Wartość produktów </p>
                            <p>{totalProductsPrice} zł</p>
                        </div>
                        <div className="summary-cart-item border-bottom">
                            <p>Dostawa</p>
                            <p>{totalDeliveryPrice} zł</p>
                        </div>
                        <div className="summary-cart-item">
                            <p>Razem</p>
                            <p className="total-price">
                                {totalProductsPrice + totalDeliveryPrice} zł
                            </p>
                        </div>
                        <button
                            className="buy-and-pay-button"
                            onClick={handleBuyAndPayClick}
                        >
                            Kupuję i Płacę
                        </button>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
