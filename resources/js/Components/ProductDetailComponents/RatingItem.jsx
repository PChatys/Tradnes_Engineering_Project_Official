import React from "react";

export default function RatingItem({ rating }) {
    return (
        <li className="rating-item">
            <div className="rating-header">
                <p className="rating-user">
                    <strong>{rating.user.name_surname}</strong>
                </p>
                <div className="star-rating-display">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <i
                            key={star}
                            className={`fas fa-star ${
                                star <= rating.rating ? "filled" : ""
                            }`}
                        ></i>
                    ))}
                </div>
            </div>
            <p className="rating-content">{rating.conntet}</p>
        </li>
    );
}
