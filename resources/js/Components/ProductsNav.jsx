import React from "react";

export default function ProductsNav({
    isCategoryContainerOpen,
    setCategoryContainerOpen,
}) {
    return (
        <div className="products-nav">
            <div className="category-filter">
                <button
                    data-ignore
                    className={`category-select-button ${
                        isCategoryContainerOpen ? "open" : ""
                    }`}
                    onClick={() => {
                        setCategoryContainerOpen((prevState) => !prevState);
                    }}
                >
                    Kategorie
                </button>
            </div>

            <div className="blank"></div>
        </div>
    );
}
