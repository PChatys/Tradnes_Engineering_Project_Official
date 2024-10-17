import React, { useState, useEffect } from "react";
import CategoryContainer from "./CategoryContainer";

export default function CategoryFilter({ onCategoryChange }) {
    const [isCategoryContainerOpen, setCategoryContainerOpen] = useState(false);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch categories from the API
    const fetchCategories = async () => {
        setLoading(true);
        const storedCategories = sessionStorage.getItem("categoriesSV");
        if (storedCategories) {
            setCategories(JSON.parse(storedCategories));
            setLoading(false);
        } else {
            try {
                const response = await fetch("/api/categories/list");
                const data = await response.json();
                setCategories(data);
                sessionStorage.setItem("categoriesSV", JSON.stringify(data)); // Store categories in session storage
            } catch (error) {
                console.error("Error fetching categories:", error);
            } finally {
                setLoading(false);
            }
        }
    };

    // Toggle category container visibility
    const handleCategoryToggle = () => {
        setCategoryContainerOpen((prevState) => !prevState);
        if (!isCategoryContainerOpen) {
            fetchCategories(); // Fetch categories only when opening the container
        }
    };

    // Handle click outside the category container
    const handleClickOutside = (event) => {
        const filterButton = document.querySelector(".category-select-button");
        const categoryContainer = document.querySelector(".category-container");

        // Check if the elements exist before interacting with them
        if (
            filterButton &&
            categoryContainer && // Ensure both elements exist
            !filterButton.contains(event.target) &&
            !categoryContainer.contains(event.target)
        ) {
            setCategoryContainerOpen(false); // Close container if clicked outside
        }
    };

    useEffect(() => {
        if (isCategoryContainerOpen) {
            document.addEventListener("mousedown", handleClickOutside); // Add listener only if open
        } else {
            document.removeEventListener("mousedown", handleClickOutside); // Cleanup if closed
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside); // Cleanup when unmounting
        };
    }, [isCategoryContainerOpen]);

    const closeCategoryContainer = () => {
        setCategoryContainerOpen(false);
    };

    return (
        <div className="category-filter">
            <button
                className={`category-select-button ${
                    isCategoryContainerOpen ? "open" : ""
                }`}
                onClick={handleCategoryToggle}
                aria-expanded={isCategoryContainerOpen}
                type="button"
            >
                Kategorie
            </button>
            {isCategoryContainerOpen && (
                <CategoryContainer
                    categories={categories}
                    loading={loading}
                    onCategoryChange={(categoryId, categoryName) => {
                        onCategoryChange(categoryId, categoryName);
                        closeCategoryContainer();
                    }}
                />
            )}
        </div>
    );
}
