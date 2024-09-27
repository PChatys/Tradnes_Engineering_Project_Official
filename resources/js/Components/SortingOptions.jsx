import React from "react";
import "../../css/SortingOptions.css";

const SortingOptions = ({
    sortOption,
    setSortOption,
    fetchProducts,
    selectedCategory,
}) => {
    const handleSortChange = (e) => {
        const newSortOption = e.target.value;
        setSortOption(newSortOption);
        fetchProducts(selectedCategory, 1, newSortOption);
    };

    return (
        <div className="sorting-options">
            <label htmlFor="sort">Sortowanie</label>
            <select id="sort" value={sortOption} onChange={handleSortChange}>
                <option value="default">Domyślne</option>
                <option value="price_asc">Cena: od najniższej</option>
                <option value="price_desc">Cena: od najwyższej</option>
                <option value="rating">Ocena: najwyżej oceniane</option>
            </select>
        </div>
    );
};

export default SortingOptions;
