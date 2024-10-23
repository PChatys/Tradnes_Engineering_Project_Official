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
    const uniqueMainCategories = categories.filter(
        (category, index, self) =>
            index ===
            self.findIndex(
                (cat) => cat.name === category.name // Sprawdź unikalność po nazwie kategorii
            )
    );

    // Filtruj przypisane grupy kategorii na podstawie main_category_id wybranej kategorii głównej
    const filteredGroupCategories =
        selectedMainCategory && selectedMainCategory.main_category_id
            ? selectedMainCategory.group_category.filter(
                  (groupCategory) =>
                      groupCategory.main_category_id ===
                      selectedMainCategory.main_category_id
              )
            : [];

    // Sprawdzamy, czy wybrana kategoria główna to "Inne"
    const isOtherMainCategory = selectedMainCategory?.name === "Inne";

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
                                    onMouseEnter={() => {
                                        setSelectedMainCategory(mainCategory);
                                    }}
                                    onClick={() =>
                                        onCategoryChange(
                                            "main",
                                            mainCategory.main_category_id,
                                            mainCategory.name
                                        )
                                    }
                                    className={`main-category-item ${
                                        selectedMainCategory &&
                                        selectedMainCategory.main_category_id ===
                                            mainCategory.main_category_id
                                            ? "selected"
                                            : ""
                                    }`}
                                >
                                    {mainCategory.name}{" "}
                                    {/* Wyświetlanie tylko nazwy */}
                                </li>
                            ))
                        ) : (
                            <li>Brak głównych kategorii</li>
                        )}
                    </ul>

                    {/* Right side: Group Categories & Subcategories */}
                    <div className="group-category-list">
                        {selectedMainCategory && !isOtherMainCategory && (
                            <div className="group-category-grid">
                                {/* Wyświetl przypisane grupy kategorii dla wybranego main_category_id */}
                                {filteredGroupCategories.length > 0 ? (
                                    filteredGroupCategories.map(
                                        (groupCategory) => {
                                            // Sprawdzamy, czy grupa kategorii to "Inne"
                                            const isOtherGroupCategory =
                                                groupCategory.name === "Inne";

                                            return (
                                                <div
                                                    key={
                                                        groupCategory.group_category_id
                                                    }
                                                    className="group-category-item"
                                                >
                                                    <h3
                                                        onClick={() =>
                                                            onCategoryChange(
                                                                "group",
                                                                groupCategory.group_category_id,
                                                                groupCategory.name
                                                            )
                                                        }
                                                    >
                                                        {groupCategory.name}
                                                    </h3>
                                                    {/* Podkategorie są wyświetlane tylko, jeśli grupa nie jest "Inne" */}
                                                    {!isOtherGroupCategory && (
                                                        <ul className="subcategory-list">
                                                            {groupCategory.category
                                                                .filter(
                                                                    (
                                                                        subCategory,
                                                                        index,
                                                                        self
                                                                    ) =>
                                                                        index ===
                                                                        self.findIndex(
                                                                            (
                                                                                sc
                                                                            ) =>
                                                                                sc.category_id ===
                                                                                subCategory.category_id
                                                                        )
                                                                )
                                                                .map(
                                                                    (
                                                                        subCategory
                                                                    ) => (
                                                                        <li
                                                                            key={
                                                                                subCategory.category_id
                                                                            }
                                                                            onClick={() =>
                                                                                onCategoryChange(
                                                                                    "sub",
                                                                                    subCategory.category_id,
                                                                                    subCategory.name
                                                                                )
                                                                            }
                                                                        >
                                                                            {
                                                                                subCategory.name
                                                                            }
                                                                        </li>
                                                                    )
                                                                )}
                                                        </ul>
                                                    )}
                                                </div>
                                            );
                                        }
                                    )
                                ) : (
                                    <div></div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
