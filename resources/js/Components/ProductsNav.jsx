import React from "react";
import CategoryFilter from "./CategoryFilter";
import "../../css/ProductsNav.css";

export default function ProductsNav({ onCategoryChange }) {
    return (
        <div className="products-nav-container">
            <div className="products-nav">
                <CategoryFilter onCategoryChange={onCategoryChange} />
            </div>
        </div>
    );
}
