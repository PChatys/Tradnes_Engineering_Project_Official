import React from "react";

export default function CategoryContainer({
    categories,
    loading,
    onCategoryChange,
}) {
    return (
        <div className="category-container">
            {loading ? (
                <p>Ładowanie kategorii...</p>
            ) : (
                <ul className="category-list" role="menu">
                    <li role="menuitem" onClick={() => onCategoryChange("")}>
                        Wszystkie kategorie
                    </li>
                    {categories.length > 0 ? (
                        categories.map((category) => (
                            <li
                                role="menuitem"
                                key={category.category_id}
                                onClick={() =>
                                    onCategoryChange(category.category_id)
                                } // Call onCategoryChange
                            >
                                {category.name}
                            </li>
                        ))
                    ) : (
                        <li role="menuitem">Brak kategorii</li>
                    )}
                </ul>
            )}
        </div>
    );
}
