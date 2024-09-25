import React, { useState } from "react";
import axios from "axios";

export default function RatingForm({ sellerId, auth, refreshData }) {
    const [ratingValue, setRatingValue] = useState("");
    const [ratingContent, setRatingContent] = useState("");
    const [error, setError] = useState(null);

    const handleRatingSubmit = async (e) => {
        e.preventDefault();
        if (!ratingValue) {
            setError("Wprowadź ocenę");
            return;
        }

        const ratingData = {
            rating: ratingValue,
            content: ratingContent,
            user_id: auth.user.id,
            seller_id: sellerId, // Use seller_id here
        };

        try {
            await axios.post(`/api/rating_sellers/add`, ratingData);
            setRatingValue("");
            setRatingContent("");
            setError(null);
            refreshData(); // Refresh data after submitting the rating
        } catch (error) {
            setError("Błąd dodawania opini.");
        }
    };

    return (
        <form onSubmit={handleRatingSubmit} className="rating-form">
            {error && <p className="error">{error}</p>}
            <div className="rating-form-group">
                <label className="rating-form-label">Ocena:</label>
                <div className="star-rating">
                    {[5, 4, 3, 2, 1].map((star) => (
                        <React.Fragment key={star}>
                            <input
                                type="radio"
                                id={`star${star}`}
                                name="rating"
                                value={star}
                                checked={ratingValue === star.toString()}
                                onChange={(e) => setRatingValue(e.target.value)}
                            />
                            <label htmlFor={`star${star}`}>
                                <i className="fas fa-star"></i>
                            </label>
                        </React.Fragment>
                    ))}
                </div>
            </div>
            <div className="rating-form-group">
                <label className="rating-form-label">Treść opinii:</label>
                <textarea
                    value={ratingContent}
                    onChange={(e) => setRatingContent(e.target.value)}
                    className="rating-form-textarea"
                />
            </div>
            <button type="submit" className="submit-rating-button">
                Dodaj opinię
            </button>
        </form>
    );
}
