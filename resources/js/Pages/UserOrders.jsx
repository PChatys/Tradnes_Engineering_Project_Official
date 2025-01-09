import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "@/Components/Navbar";
import ProductsNav from "@/Components/ProductsNav";
import Footer from "@/Components/Footer";
import Loading from "@/Components/Loading";
import LoadFavoritesToSessionStorage from "@/Components/LoadFavoritesToSessionStorage";
import "../../css/UserOrders.css";

const UserOrders = ({ auth }) => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [orders, setOrders] = useState([]);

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
                // Sort orders by creation date (newest first)
                const sortedOrders = response.data.sort((a, b) => {
                    const dateA = new Date(a.create_at);
                    const dateB = new Date(b.create_at);
                    return dateB - dateA; // Sorting in descending order (newest first)
                });

                setOrders(sortedOrders);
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
                                <h2 className="order-date">
                                    Data złożenia zamówienia:{" "}
                                    {new Date(
                                        order.create_at
                                    ).toLocaleDateString("pl-PL", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </h2>
                                <h3>Zamówienie: {order.order_id}</h3>
                                <p>Sprzedawca: {order.company_name}</p>
                                <p
                                    className={`order-status ${order.order_status
                                        .toLowerCase()
                                        .replace(/ /g, "-")}`}
                                >
                                    Status: {order.order_status}
                                </p>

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
