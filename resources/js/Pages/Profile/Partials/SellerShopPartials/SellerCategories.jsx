import React, { useState, useEffect } from "react";
import axios from "axios";
import Loading from "@/Components/Loading";

export default function SellerCategories({ sellerId }) {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchSellerCategories = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                `/api/products/list_seller_categories/${sellerId}`
            );
            setCategories(response.data || []);
        } catch (error) {
            console.error("Error fetching seller categories:", error);
            setError("Błąd podczas pobierania kategorii sprzedającego.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSellerCategories();
    }, [sellerId]);

    if (loading) {
        return <Loading />;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="seller-categories">
            <h3>Kategorie</h3>
            {categories.length > 0 ? (
                <ul className="category-list">
                    {categories.map((category) => (
                        <li key={category.category_id}>{category.name}</li>
                    ))}
                </ul>
            ) : (
                <p>Sprzedawca nie posiada produktów w kategoriach.</p>
            )}
        </div>
    );
}
