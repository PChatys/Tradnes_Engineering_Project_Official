import React, { useState } from "react";
import axios from "axios";

export default function ProductRatingForm({
    productId,
    user,
    currentPage,
    refreshRatings,
}) {
    const [newRating, setNewRating] = useState({
        rating: 0,
        content: "",
    });
    const [error, setError] = useState(null);

    const handleAddRating = async (e) => {
        e.preventDefault();
        if (!user) {
            alert("Musisz być zalogowany, aby dodać opinię.");
            return;
        }

        try {
            console.log("Dodawanie opinii:", {
                product_id: productId,
                user_id: user.id,
                rating: newRating.rating,
                content: newRating.content,
            });

            const response = await axios.post("/api/rating_products/add", {
                product_id: productId,
                user_id: user.id,
                rating: newRating.rating,
                content: newRating.content,
            });

            console.log("Odpowiedź z serwera:", response.data);

            if (response.data.success) {
                refreshRatings(1);
                setNewRating({ rating: 0, content: "" });
            } else {
                alert("Nie udało się dodać opinii.");
            }
        } catch (error) {
            console.error("Error adding rating:", error);
            setError("Wystąpił błąd podczas dodawania opinii.");
        }
    };

    // Funkcja renderująca gwiazdki z odpowiednim kolorem
    const renderStars = () => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            let starColor = "#e0e0e0"; // Domyślny kolor (szary)

            // Ustalamy kolor gwiazdki na podstawie oceny
            if (i <= newRating.rating) {
                switch (newRating.rating) {
                    case 1:
                        starColor = "#ff0000";
                        break;
                    case 2:
                        starColor = "#ff7f00";
                        break;
                    case 3:
                        starColor = "#ffbb00";
                        break;
                    case 4:
                        starColor = "#ffff00";
                        break;
                    case 5:
                        starColor = "#ffff00";
                        break;
                    default:
                        break;
                }
            }

            stars.push(
                <span
                    key={i}
                    className="star"
                    onClick={() => setNewRating({ ...newRating, rating: i })}
                    style={{
                        color: starColor,
                        fontSize: "30px",
                        cursor: "pointer",
                    }}
                >
                    ★
                </span>
            );
        }
        return <div className="star-rating">{stars}</div>;
    };

    return (
        <form onSubmit={handleAddRating} className="rating-form">
            <div className="rating-form-group">
                <label className="rating-form-label">Ocena:</label>
                {renderStars()}
            </div>
            <div className="rating-form-group">
                <label className="rating-form-label">Treść opinii:</label>
                <textarea
                    id="content"
                    value={newRating.content}
                    onChange={(e) =>
                        setNewRating({ ...newRating, content: e.target.value })
                    }
                    className="rating-form-textarea"
                />
            </div>
            <button type="submit" className="submit-rating-button">
                Dodaj opinię
            </button>
            {error && <p className="error">{error}</p>}
        </form>
    );
}
