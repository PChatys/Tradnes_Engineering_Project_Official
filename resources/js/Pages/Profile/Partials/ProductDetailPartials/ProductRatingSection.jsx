import React, { useState } from "react";
import ProductRatingForm from "./ProductRatingForm";
import ProductRatingList from "./ProductRatingList";

export default function ProductRatingSection({ productId, user }) {
    const [currentPage, setCurrentPage] = useState(1);

    const refreshRatings = (page) => {
        setCurrentPage(page);
    };

    return (
        <div className="ratings-section">
            <h2>Opinie o produkcie</h2>

            <ProductRatingForm
                productId={productId}
                user={user}
                currentPage={currentPage}
                refreshRatings={refreshRatings}
            />

            <ProductRatingList
                productId={productId}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
            />
        </div>
    );
}
