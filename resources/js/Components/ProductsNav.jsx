import React from "react";
import CategoryFilter from "./CategoryFilter";

export default function ProductsNav({ onCategoryChange }) {
    return (
        <div className="products-nav">
            <CategoryFilter onCategoryChange={onCategoryChange} />{" "}
            {/* Pass the prop down */}
        </div>
    );
}
