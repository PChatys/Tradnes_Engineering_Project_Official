import React, { useState, useEffect, useRef } from "react";
import Navbar from "@/Components/Navbar";
import { Link } from "@inertiajs/react";
import ProductsNav from "@/Components/ProductsNav";
import CategoryContainer from "@/Components/CategoryContainer";
import "../../css/Products.css";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

export default function Products({ auth }) {
    const [products, setProducts] = useState([]); // Array of products
    const [categories, setCategories] = useState([]); // Array of categories
    const [selectedCategory, setSelectedCategory] = useState(""); // Selected category
    const [isCategoryContainerOpen, setCategoryContainerOpen] = useState(false); // Open or close category container
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });
    const categoryContainerRef = useRef(null);

    // Fetch products based on the selected category and page
    const fetchProducts = async (category = "", page = 1) => {
        const endpoint = category
            ? `/api/products/list_category/${category}?page=${page}`
            : `/api/products/list?page=${page}`;
        console.log("Fetching products from:", endpoint); // Log the endpoint
        try {
            const response = await fetch(endpoint);
            const data = await response.json();
            console.log("Received products data:", data); // Log the data received
            setProducts(data.data || []); // Set the products
            setPagination({
                current_page: data.current_page,
                last_page: data.last_page,
                total: data.total,
            }); // Update pagination info
        } catch (error) {
            console.error("Error fetching products:", error);
            setProducts([]); // Reset products to an empty array
        }
    };

    // Fetch categories
    const fetchCategories = async () => {
        try {
            const response = await fetch("/api/categories/list");
            const data = await response.json();
            setCategories(data.data || []); // Set categories, default to an empty array if undefined
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    // Initial fetch of products and categories
    useEffect(() => {
        fetchProducts(); // Load products on initial render
        fetchCategories(); // Load categories on initial render
    }, []);

    // Handle category change
    const handleCategoryChange = (category) => {
        console.log("Selected category:", category); // Log the selected category
        setSelectedCategory(category); // Set selected category
        fetchProducts(category, 1); // Fetch products for the selected category
        setCategoryContainerOpen(false); // Close category container
    };

    // Handle pagination change
    const handlePageChange = (event, value) => {
        fetchProducts(selectedCategory, value); // Fetch products for the selected page
    };

    // Close category container when clicking outside of it
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (event.target.hasAttribute("data-ignore")) {
                return;
            }

            if (
                categoryContainerRef.current &&
                !categoryContainerRef.current.contains(event.target)
            ) {
                setCategoryContainerOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <>
            <Navbar user={auth.user} />
            <ProductsNav
                isCategoryContainerOpen={isCategoryContainerOpen}
                setCategoryContainerOpen={setCategoryContainerOpen}
            />

            {isCategoryContainerOpen && (
                <CategoryContainer
                    categories={categories}
                    handleCategoryChange={handleCategoryChange}
                    categoryContainerRef={categoryContainerRef}
                />
            )}

            <div className="products-page">
                {console.log("Current products state:", products)}{" "}
                {/* Log products state */}
                {Array.isArray(products) && products.length > 0 ? ( // Check if products exists and is an array
                    <div className="product-grid">
                        {products.map((product) => (
                            <div
                                className="product-card"
                                key={product.product_id}
                            >
                                <Link href={`/products/${product.product_id}`}>
                                    <div className="product-card-content">
                                        <img
                                            src={
                                                product.image_product?.[0]
                                                    ?.path ||
                                                "../../images/digital-picture.png"
                                            }
                                            alt={
                                                product.name || "Product image"
                                            }
                                            className="product-image"
                                        />
                                        <h2 className="product-name">
                                            {product.name}
                                        </h2>
                                        <p className="product-price">
                                            {product.price} zł
                                        </p>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>Brak produktów do wyświetlenia.</p>
                )}
                {/* Pagination using Material UI */}
                <div className="pagination-container">
                    <Stack spacing={2} className="pagination">
                        <Pagination
                            count={pagination.last_page}
                            page={pagination.current_page}
                            onChange={handlePageChange}
                            shape="rounded"
                            variant="outlined"
                        />
                    </Stack>
                </div>
            </div>
        </>
    );
}
