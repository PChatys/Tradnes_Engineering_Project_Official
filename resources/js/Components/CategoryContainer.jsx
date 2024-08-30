import React from "react";

export default function CategoryContainer({
    categories,
    handleCategoryChange,
    categoryContainerRef,
}) {
    return (
        <div className="category-container" ref={categoryContainerRef}>
            <ul className="category-list">
                <li onClick={() => handleCategoryChange("")}>
                    Wszystkie kategorie
                </li>
                {categories.map((category) => (
                    <li
                        key={category.id}
                        onClick={() => handleCategoryChange(category.id)}
                    >
                        {category.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}
