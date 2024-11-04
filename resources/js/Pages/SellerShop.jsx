import React, { useState, useEffect } from "react";
import { usePage, Link } from "@inertiajs/react";
import axios from "axios";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import SellerShopNav from "./Profile/Partials/SellerShopPartials/SellerShopNav";
import ProductsNav from "@/Components/ProductsNav";
import "../../css/SellerShop.css";
import PaginationComponent from "@/Components/PaginationComponent";
import TopPaginationComponent from "@/Components/TopPaginationComponent";
import SortingOptions from "@/Components/SortingOptions";
import Loading from "@/Components/Loading";
import ProductCard from "@/Components/ProductCard";

export default function SellerShop({ sellerId, sellerName }) {
    const { auth } = usePage().props;
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });
    const [selectedCategory, setSelectedCategory] = useState("default");
    const [sortOption, setSortOption] = useState("default");

    // Retrieve sellerId from sessionStorage if not passed in as a prop
    const sellerIdFromStorage = sellerId || sessionStorage.getItem("sellerId");

    const fetchProducts = async (page = 1) => {
        setLoading(true);
        try {
            const response = await axios.get(
                `/api/products/list_seller/${sellerIdFromStorage}?page=${page}`
            );

            setProducts(response.data.data || []);
            setPagination({
                current_page: response.data.current_page,
                last_page: response.data.last_page,
                total: response.data.total,
            });
        } catch (error) {
            console.error("Error fetching products:", error);
            setError("Błąd podczas pobierania produktów.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [sellerIdFromStorage]);

    const handlePageChange = (event, value) => {
        fetchProducts(value);
    };

    const handleCategoryChange = (categoryType, categoryId, categoryName) => {
        if (categoryId && categoryName) {
            sessionStorage.setItem(
                "selectedCategory",
                JSON.stringify({ categoryType, categoryId, categoryName })
            );
            window.location.href = `/produkty/${categoryName}`;
        } else {
            window.location.href = `/produkty`;
        }
    };

    const handleSortChange = (newSortOption) => {
        setSortOption(newSortOption);
        setPagination((prev) => ({ ...prev, current_page: 1 })); // Reset to first page on sort change
        fetchProducts(1); // Fetch products with new sort option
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
            <SellerShopNav
                sellerId={sellerIdFromStorage}
                sellerName={sellerName}
            />
            <div className="seller-shop-container">
                <div className="side-panel-container">
                    <div className="seller-filters">
                        {/* <SellerCategories sellerId={sellerId} /> */}
                    </div>
                </div>

                <div className="products-page">
                    <div className="products-page-top">
                        <SortingOptions
                            sortOption={sortOption}
                            setSortOption={handleSortChange}
                        />
                        {pagination.total > 0 && (
                            <TopPaginationComponent
                                currentPage={pagination.current_page}
                                totalPages={pagination.last_page}
                                handlePageChange={handlePageChange}
                            />
                        )}
                    </div>
                    <div className="product-grid">
                        {products.length === 0 ? (
                            <p>Brak produktów do wyświetlenia.</p>
                        ) : (
                            products.map((product) => (
                                <ProductCard
                                    product={product}
                                    key={product.product_id}
                                />
                            ))
                        )}
                    </div>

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
