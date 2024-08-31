import React from "react";

export default function RatingItem({ rating }) {
    const { user, rating: ratingValue, content, created_at } = rating;

    const formattedDate = new Date(created_at).toLocaleDateString("pl-PL", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    const userName = user.client?.name || "Anonimowy użytkownik";

    return (
        <li className="rating-item">
            <div className="rating-header">
                <p className="rating-meta">
                    Dodano: {formattedDate} - {userName}
                </p>
                <div className="star-rating-display">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <i
                            key={star}
                            className={`fas fa-star ${
                                star <= ratingValue ? "filled" : ""
                            }`}
                        ></i>
                    ))}
                </div>
            </div>
            <p className="rating-content">{content}</p>
        </li>
    );
}
