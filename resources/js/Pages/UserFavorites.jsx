import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "@/Components/Navbar";
import ProductsNav from "@/Components/ProductsNav";
import Footer from "@/Components/Footer";
import Loading from "@/Components/Loading";
import ProductCard from "@/Components/ProductCard";
import "../../css/UserFavorites.css";

const UserFavorites = ({ auth }) => {
    const [loading, setLoading] = useState(true); // Initial loading state for the entire component
    const [error, setError] = useState(null);
    const [favorites, setFavorites] = useState([]);

    const fetchFavorites = async () => {
        if (!auth.user?.id) return;
        try {
            setLoading(true);
            const response = await axios.get(
                `/api/favorites/show?user_id=${auth.user.id}`
            );

            // Check if the response indicates no conversations
            if (response.data.success === false) {
                setFavorites([]);
                setError("Brak ulubionych"); // Set an error message
                return;
            }

            // Check if the response is an array and set messages
            if (Array.isArray(response.data)) {
                setFavorites(response.data);
            } else {
                setFavorites([]);
                setError("Wystąpił błąd podczas ładowania ulubionych.");
            }
        } catch (error) {
            console.error("Error fetching favorites:", error);
            setError(
                "Wystąpił błąd podczas ładowania ulubionych. Spróbuj ponownie później."
            );
            setFavorites([]);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryChange = (categoryId, categoryName) => {
        if (categoryId && categoryName) {
            window.location.href = `/produkty/${categoryId}/${categoryName}`;
        } else {
            window.location.href = `/produkty`;
        }
    };

    useEffect(() => {
        fetchFavorites();
    }, []);

    if (loading) {
        return (
            <>
                <Navbar user={auth.user} />
                <ProductsNav onCategoryChange={handleCategoryChange} />
                <div className="user-favorites-container">
                    <h1>Ulubione</h1>
                    <div className="user-favorites">
                        <Loading />
                    </div>
                </div>

                <Footer />
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navbar user={auth.user} />
                <ProductsNav onCategoryChange={handleCategoryChange} />
                <div className="user-favorites-container">
                    <h1>Ulubione</h1>
                    <div className="user-favorites">
                        <p>{error}</p>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <ProductsNav onCategoryChange={handleCategoryChange} />
            <div className="user-favorites-container">
                <h1>Ulubione</h1>
                <div className="user-favorites">
                    {favorites.length > 0 ? (
                        <div className="user-favorites-grid">
                            {favorites.map((product) => {
                                return (
                                    <ProductCard
                                        product={product.product}
                                        key={product.product.product_id}
                                        auth={auth}
                                    />
                                );
                            })}
                        </div>
                    ) : (
                        <p className="error">Brak produktów do wyświetlenia.</p>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default UserFavorites;
