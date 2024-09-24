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

                {/* Conditional rendering for categories */}
                {Array.isArray(categories) && categories.length > 0 ? (
                    categories.map((category) => (
                        <li
                            key={category.category_id}
                            onClick={() =>
                                handleCategoryChange(category.category_id)
                            }
                        >
                            {category.name}
                        </li>
                    ))
                ) : (
                    <li>Brak kategorii</li> // This can be any fallback if there are no categories
                )}
            </ul>
        </div>
    );
}
