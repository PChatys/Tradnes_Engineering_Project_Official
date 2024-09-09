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
                        key={category.category_id}
                        onClick={() =>
                            handleCategoryChange(category.category_id)
                        }
                    >
                        {category.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}
