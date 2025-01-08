import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "@/Components/Navbar";
import ProductsNav from "@/Components/ProductsNav";
import Footer from "@/Components/Footer";
import Loading from "@/Components/Loading";
import ProductCard from "@/Components/ProductCard";
import LoadFavoritesToSessionStorage from "@/Components/LoadFavoritesToSessionStorage";
import "../../css/UserOrders.css";

const UserOrders = ({ auth }) => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [orders, setOrders] = useState([]);
    const [paymentDetails, setPaymentDetails] = useState({});

    const fetchOrders = async () => {
        if (!auth.user?.id) return;
        try {
            setLoading(true);
            const response = await axios.get(
                `/api/order_details/list/user?user_id=${auth.user.id}`
            );

            if (response.data.success === false) {
                setOrders([]);
                setError("Brak zamówień");
                return;
            }

            if (Array.isArray(response.data)) {
                setOrders(response.data);
                // for (const order of response.data) {
                //     await fetchPaymentDetails(order.order_id);
                // }
            } else {
                setOrders([]);
                setError("Wystąpił błąd podczas ładowania zamówień.");
            }
        } catch (error) {
            console.error("Error fetching orders:", error);
            setError(
                "Wystąpił błąd podczas ładowania zamówień. Spróbuj ponownie później."
            );
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchPaymentDetails = async (orderId) => {
        try {
            const response = await axios.post(
                `/api/payment/show_payment_by_order_id?order_id=${orderId}`
            );

            if (response.data.success === false) {
                setPaymentDetails((prevDetails) => ({
                    ...prevDetails,
                    [orderId]: { error: "Brak szczegółów płatności" },
                }));
                return;
            }

            setPaymentDetails((prevDetails) => ({
                ...prevDetails,
                [orderId]: response.data,
            }));
        } catch (error) {
            console.error("Error fetching payment details:", error);
            setPaymentDetails((prevDetails) => ({
                ...prevDetails,
                [orderId]: {
                    error: "Błąd podczas pobierania szczegółów płatności",
                },
            }));
        }
    };

    const handleCategoryChange = (categoryType, categoryId, categoryName) => {
        if (categoryId && categoryName) {
            sessionStorage.setItem(
                "selectedCategory",
                JSON.stringify({ categoryType, categoryId, categoryName })
            );
            window.location.href = `/produkty/${categoryName}`;
        } else {
            window.location.href = `/produkty`;
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <>
            <LoadFavoritesToSessionStorage userId={auth.user.id} />
            <Navbar user={auth.user} />
            <ProductsNav onCategoryChange={handleCategoryChange} />
            <div className="user-orders-container">
                <h1>Moje zamówienia</h1>
                <div className="user-orders">
                    {loading ? (
                        <Loading />
                    ) : orders.length > 0 ? (
                        orders.map((order) => (
                            <div key={order.order_id} className="order-card">
                                <h3>Zamówienie: {order.order_id}</h3>
                                <p>Sprzedawca ID: {order.seller_id}</p>

                                <table className="order-products-table">
                                    <tbody>
                                        {order.products.map(
                                            (product, index) => (
                                                <tr key={index}>
                                                    <td>
                                                        {product.product.name}
                                                    </td>
                                                    <td>{product.price} zł</td>
                                                    <td>x{product.quantity}</td>
                                                    <td className="right">
                                                        <div className="order-image-container">
                                                            <img
                                                                src={
                                                                    product
                                                                        .product
                                                                        .image
                                                                        .path
                                                                }
                                                                alt={
                                                                    product
                                                                        .product
                                                                        .name
                                                                }
                                                                className="product-image"
                                                            />
                                                        </div>
                                                    </td>
                                                </tr>
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        ))
                    ) : (
                        <p>{error || "Brak zamówień do wyświetlenia."}</p>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default UserOrders;
