import React, { useState } from "react";
import { submitRating } from "./api";

export default function RatingForm({ productId, auth, setRatings, ratings }) {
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
            conntet: ratingContent,
            user_id: auth.user.id,
            product_id: productId,
        };

        try {
            const newRating = await submitRating(ratingData);
            setRatings([...ratings, newRating]);
            setRatingValue("");
            setRatingContent("");
            setError(null);
        } catch (error) {
            setError("Błąd dodawania opini.");
        }
    };

    return (
        <form onSubmit={handleRatingSubmit} className="rating-form">
            <h3 className="rating-form-title">Dodaj opinię</h3>
            {error && <p className="error">{error}</p>}
            <div className="rating-form-group">
                <label className="rating-form-label">Ocena:</label>
                <div className="star-rating">
                    {[1, 2, 3, 4, 5].map((star) => (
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
