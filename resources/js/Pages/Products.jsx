import React, { useState, useEffect } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import ProductsNav from "@/Components/ProductsNav";
import "../../css/Products.css";
import Loading from "@/Components/Loading";
import ProductCard from "@/Components/ProductCard";
import SortingOptions from "@/Components/SortingOptions";
import PaginationComponent from "@/Components/PaginationComponent";
import TopPaginationComponent from "@/Components/TopPaginationComponent";

export default function Products({ auth }) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [products, setProducts] = useState([]);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });
    const [selectedMainCategory, setSelectedMainCategory] = useState(null);
    const [selectedGroupCategory, setSelectedGroupCategory] = useState(null);
    const [selectedSubCategory, setSelectedSubCategory] = useState(null);
    const [sortOption, setSortOption] = useState("default");

    const fetchProducts = async (page = 1, sort = "default") => {
        setLoading(true);

        try {
            // Initialize categoryParam based on selected categories
            const categoryParam = selectedSubCategory
                ? `&category_id=${selectedSubCategory.categoryId}`
                : selectedGroupCategory
                ? `&group_category_id=${selectedGroupCategory.categoryId}`
                : selectedMainCategory
                ? `&main_category_id=${selectedMainCategory.categoryId}`
                : "";

            // Fetch products based on selected categories
            const response = await fetch(
                `/api/products/filter?page=${page}${categoryParam}&filter_type=${sort}`
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            setProducts(data.data || []);
            setPagination({
                current_page: data.current_page,
                last_page: data.last_page,
                total: data.total,
            });
        } catch (error) {
            setError("Błąd podczas pobierania produktów.");
            console.error("Error fetching products:", error); // Log the error details
            setProducts([]);
        } finally {
            setError("");
            setLoading(false);
        }
    };

    // Set category from URL and fetch products
    useEffect(() => {
        fetchProducts(pagination.current_page, sortOption);
    }, []); // Run only once on mount to get category from URL

    useEffect(() => {
        fetchProducts(pagination.current_page, sortOption);
    }, [
        selectedMainCategory,
        selectedGroupCategory,
        selectedSubCategory,
        pagination.current_page,
        sortOption,
    ]);

    const handlePageChange = (event, value) => {
        setPagination((prev) => ({ ...prev, current_page: value })); // Update current page
    };

    const handleCategoryChange = (categoryType, categoryId, categoryName) => {
        if (categoryType === "main") {
            setSelectedMainCategory({ categoryId, categoryName });
            setSelectedGroupCategory(null);
            setSelectedSubCategory(null);
        } else if (categoryType === "group") {
            setSelectedGroupCategory({ categoryId, categoryName });
            setSelectedSubCategory(null);
        } else if (categoryType === "sub") {
            setSelectedSubCategory({ categoryId, categoryName });
        }

        setPagination((prev) => ({ ...prev, current_page: 1 })); // Reset to first page on category change

        const slug = generateSlug(categoryName);
        const newUrl = `/produkty/${slug}`;

        if (window.location.pathname !== newUrl) {
            window.history.pushState(null, "", newUrl);
        }
    };

    const handleSortChange = (newSortOption) => {
        setSortOption(newSortOption);
        setPagination((prev) => ({ ...prev, current_page: 1 })); // Reset to first page on sort change
        fetchProducts(1, newSortOption); // Fetch products with new sort option
    };

    const generateSlug = (name) => {
        return name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-") // Zamień znaki niealfanumeryczne na myślniki
            .replace(/^-+|-+$/g, ""); // Usuń myślniki na początku i końcu
    };

    if (loading) {
        return (
            <>
                <Navbar user={auth.user} />
                <ProductsNav onCategoryChange={handleCategoryChange} />
                <Loading />
                <Footer />
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navbar user={auth.user} />
                <ProductsNav onCategoryChange={handleCategoryChange} />
                <div className="products-page-container">
                    <p className="error">{error}</p>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar user={auth.user} />
            <ProductsNav onCategoryChange={handleCategoryChange} />
            <div className="products-page-container">
                <div className="side-panel-container">.</div>
                <div className="products-page">
                    <div className="products-page-top">
                        <SortingOptions
                            sortOption={sortOption}
                            setSortOption={handleSortChange} // Update to use handleSortChange
                        />
                        {pagination.total > 0 && (
                            <TopPaginationComponent
                                currentPage={pagination.current_page}
                                totalPages={pagination.last_page}
                                handlePageChange={handlePageChange}
                            />
                        )}
                    </div>

                    {products.length > 0 ? (
                        <div className="product-grid">
                            {products.map((product) => {
                                return (
                                    <ProductCard
                                        product={product}
                                        key={product.product_id}
                                        auth={auth}
                                    />
                                );
                            })}
                        </div>
                    ) : (
                        <p className="error">Brak produktów do wyświetlenia.</p>
                    )}

                    {pagination.total > 0 && (
                        <PaginationComponent
                            currentPage={pagination.current_page}
                            totalPages={pagination.last_page}
                            handlePageChange={handlePageChange}
                        />
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
}
