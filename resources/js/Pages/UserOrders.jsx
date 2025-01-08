import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "@/Components/Navbar";
import ProductsNav from "@/Components/ProductsNav";
import Footer from "@/Components/Footer";
import Loading from "@/Components/Loading";
import ProductCard from "@/Components/ProductCard";
import LoadFavoritesToSessionStorage from "@/Components/LoadFavoritesToSessionStorage";
//import "../../css/UserOrders.css";

const UserOrders = ({ auth }) => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [orders, setOrders] = useState([]);

    const fetchOrders = async () => {
        if (!auth.user?.id) return;
        try {
            setLoading(true);
            const response = await axios.get(
                `/api/order_details/list/user?user_id=${auth.user.id}`,
                {
                    user_id: auth.user.id,
                }
            );

            if (response.data.success === false) {
                setOrders([]);
                setError("Brak zamówień");
                return;
            }

            if (Array.isArray(response.data)) {
                setOrders(response.data);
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
                <div className="user-orders"></div>
            </div>
            <Footer />
        </>
    );
};

export default UserOrders;
