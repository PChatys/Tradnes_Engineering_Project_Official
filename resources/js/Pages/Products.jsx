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
    const [selectedCategory, setSelectedCategory] = useState(null);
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
                    ? `/api/products/list_category/${categoryId}?page=${page}&filter_type=${sort}` // Updated route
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

    useEffect(() => {
        fetchProducts(selectedCategory);
    }, [selectedCategory]);

    const handlePageChange = (event, value) => {
        fetchProducts(selectedCategory, value, sortOption);
    };

    const handleCategoryChange = (categoryId) => {
        setSelectedCategory(categoryId);
        fetchProducts(categoryId, 1, sortOption);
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
            <ProductsNav onCategoryChange={handleCategoryChange} />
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
