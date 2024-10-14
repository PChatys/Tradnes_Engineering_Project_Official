import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMessage } from "@fortawesome/free-solid-svg-icons";
import CategoryFilter from "./CategoryFilter";
import "../../css/ProductsNav.css";

export default function ProductsNav({ onCategoryChange }) {
    return (
        <div className="products-nav-container">
            <div className="products-nav">
                <CategoryFilter onCategoryChange={onCategoryChange} />
                <button className="messages-button">
                    <FontAwesomeIcon icon={faMessage} />
                </button>
            </div>
        </div>
    );
}
