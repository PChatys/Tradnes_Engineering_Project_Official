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

export default function Products({ auth, categoryId }) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [products, setProducts] = useState([]);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });
    const [selectedCategory, setSelectedCategory] = useState(categoryId);
    const [sortOption, setSortOption] = useState("default");

    const fetchProducts = async (
        categoryId = "",
        page = 1,
        sort = "default"
    ) => {
        setLoading(true);
        try {
            const response = await fetch(
                categoryId
                    ? `/api/products/filter?page=${page}&category_id=${categoryId}&filter_type=${sort}` // Updated route
                    : `/api/products/filter?page=${page}&filter_type=${sort}` // Default route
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
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    // Set category from URL and fetch products
    useEffect(() => {
        fetchProducts(selectedCategory, pagination.current_page, sortOption); // Fetch products on mount with initial categoryId
    }, []); // Run only once on mount to get category from URL

    useEffect(() => {
        fetchProducts(selectedCategory, pagination.current_page, sortOption);
    }, [selectedCategory, pagination.current_page, sortOption]); // Updated dependencies

    const handlePageChange = (event, value) => {
        setPagination((prev) => ({ ...prev, current_page: value })); // Update current page
    };

    const handleCategoryChange = (categoryId, categoryName) => {
        setSelectedCategory(categoryId);
        setPagination((prev) => ({ ...prev, current_page: 1 })); // Reset to first page on category change

        const slug = generateSlug(categoryName);
        const newUrl = `/produkty/${categoryId}/${slug}`;

        if (window.location.pathname !== newUrl) {
            window.history.pushState(null, "", newUrl);
        }
    };

    const handleSortChange = (newSortOption) => {
        setSortOption(newSortOption);
        setPagination((prev) => ({ ...prev, current_page: 1 })); // Reset to first page on sort change
        fetchProducts(selectedCategory, 1, newSortOption); // Fetch products with new sort option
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
                <p>{error}</p>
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
                            {products.map((product) => (
                                <ProductCard
                                    product={product}
                                    key={product.product_id}
                                    auth={auth}
                                />
                            ))}
                        </div>
                    ) : (
                        <p>Brak produktów do wyświetlenia.</p>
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
