import React from "react";
import Loading from "@/Components/Loading";

export default function CategoryContainer({
    categories,
    loading,
    onCategoryChange,
    selectedMainCategory,
    setSelectedMainCategory,
}) {
    // Filtruj unikalne główne kategorie
    const uniqueMainCategories = Array.from(
        new Set(categories.map((category) => category.main_category_id))
    ).map((id) =>
        categories.find((category) => category.main_category_id === id)
    );

    return (
        <div className="category-container">
            {loading ? (
                <Loading />
            ) : (
                <div className="category-grid">
                    {/* Left side: Main Categories */}
                    <ul className="main-category-list">
                        {uniqueMainCategories.length > 0 ? (
                            uniqueMainCategories.map((mainCategory) => (
                                <li
                                    key={mainCategory.main_category_id}
                                    onMouseEnter={() =>
                                        setSelectedMainCategory(mainCategory)
                                    }
                                    className={`main-category-item ${
                                        selectedMainCategory &&
                                        selectedMainCategory.main_category_id ===
                                            mainCategory.main_category_id
                                            ? "selected"
                                            : ""
                                    }`}
                                >
                                    {mainCategory.name}
                                </li>
                            ))
                        ) : (
                            <li>Brak głównych kategorii</li>
                        )}
                    </ul>

                    {/* Right side: Group Categories & Subcategories */}
                    {selectedMainCategory && (
                        <div className="group-category-grid">
                            {/* Filtruj unikalne grupy kategorii */}
                            {Array.from(
                                new Set(
                                    selectedMainCategory.group_category.map(
                                        (groupCategory) =>
                                            groupCategory.group_category_id
                                    )
                                )
                            )
                                .map((groupCategoryId) =>
                                    selectedMainCategory.group_category.find(
                                        (groupCategory) =>
                                            groupCategory.group_category_id ===
                                            groupCategoryId
                                    )
                                )
                                .map((groupCategory) => (
                                    <div
                                        key={groupCategory.group_category_id}
                                        className="group-category-item"
                                    >
                                        <h3>{groupCategory.name}</h3>
                                        <ul className="subcategory-list">
                                            {groupCategory.category.map(
                                                (subCategory) => (
                                                    <li
                                                        key={
                                                            subCategory.category_id
                                                        }
                                                        onClick={() =>
                                                            onCategoryChange(
                                                                subCategory.category_id,
                                                                subCategory.name
                                                            )
                                                        }
                                                    >
                                                        {subCategory.name}
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                    </div>
                                ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
