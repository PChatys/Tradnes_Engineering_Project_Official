import React from "react";
import RatingItem from "./RatingItem";

export default function RatingList({ ratings = [] }) {
    const sortedRatings = Array.isArray(ratings)
        ? [...ratings].sort(
              (a, b) => new Date(b.created_at) - new Date(a.created_at)
          )
        : [];

    return (
        <>
            {sortedRatings.length > 0 ? (
                <ul className="ratings-list">
                    {sortedRatings.map((rating) => (
                        <RatingItem key={rating.rating_id} rating={rating} />
                    ))}
                </ul>
            ) : (
                <p className="no-ratings-message">
                    Brak opinii dla tego produktu.
                </p>
            )}
        </>
    );
}
