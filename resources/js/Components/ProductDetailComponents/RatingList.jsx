import React from "react";
import RatingItem from "./RatingItem";

export default function RatingList({ ratings }) {
    return (
        <>
            {ratings.length > 0 ? (
                <ul className="ratings-list">
                    {ratings.map((rating) => (
                        <RatingItem key={rating.id} rating={rating} />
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
