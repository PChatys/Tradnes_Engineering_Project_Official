import React, { useState, useEffect } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import ProductsNav from "@/Components/ProductsNav";
import "../../css/Products.css";
import Loading from "@/Components/Loading";
import ProductCard from "@/Components/ProductCard";
import SortingOptions from "@/Components/SortingOptions";
import PaginationComponent from "@/Components/PaginationComponent";

export default function Products({ auth }) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [products, setProducts] = useState([]);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });
    const [selectedCategory, setSelectedCategory] = useState(null); // State for selected category
    const [sortOption, setSortOption] = useState("default");

    // Fetch products based on the selected category and page
    const fetchProducts = async (
        categoryId = "",
        page = 1
        /* sort = "default" */
    ) => {
        setLoading(true);
        try {
            const response = await fetch(
                categoryId
                    ? `/api/products/list_category/${categoryId}?page=${page}`
                    : `/api/products/list?page=${page}` // Fetch all products if no category
            );

            // Check if the response is OK
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            // Check if data.data exists and is an array
            if (Array.isArray(data.data)) {
                setProducts(data.data); // Set products if data is an array
            } else {
                console.warn("data.data is not an array: ", data.data);
                setProducts([]); // Set products to empty if data is not an array
            }

            setPagination({
                current_page: data.current_page,
                last_page: data.last_page,
                total: data.total,
            }); // Update pagination info
        } catch (error) {
            console.error("Error fetching products:", error);
            setError("Błąd podczas pobierania produktów.");
            setProducts([]); // Reset products to an empty array
        } finally {
            setLoading(false);
        }
    };

    // Initial fetch of products on component mount or category change
    useEffect(() => {
        fetchProducts(selectedCategory); // Load products for selected category or all products
    }, [selectedCategory]); // Trigger fetch when category changes

    // Handle pagination change for products
    const handlePageChange = (event, value) => {
        fetchProducts(selectedCategory, value); // Fetch products for the selected page
    };

    // Function to handle category selection
    const handleCategoryChange = (categoryId) => {
        setSelectedCategory(categoryId); // Set selected category
        fetchProducts(categoryId); // Fetch products for the selected category
    };

    if (loading) {
        return (
            <>
                <Navbar user={auth.user} />
                <Loading />
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navbar user={auth.user} />
                <p>{error}</p>
            </>
        );
    }

    return (
        <>
            <Navbar user={auth.user} />
            <ProductsNav onCategoryChange={handleCategoryChange} />{" "}
            <div className="products-page-container">
                <div className="side-panel-container">.</div>
                <div className="products-page">
                    <SortingOptions
                        sortOption={sortOption}
                        setSortOption={setSortOption}
                        fetchProducts={fetchProducts}
                        selectedCategory={selectedCategory}
                    />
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

                    {/* Pagination for products */}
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
