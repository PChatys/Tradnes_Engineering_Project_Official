import React from "react";
import Loading from "@/Components/Loading";

export default function CategoryContainer({
    categories,
    loading,
    onCategoryChange,
}) {
    return (
        <div className="category-container">
            {loading ? (
                <Loading />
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
                                    onCategoryChange(
                                        category.category_id,
                                        category.name
                                    )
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
