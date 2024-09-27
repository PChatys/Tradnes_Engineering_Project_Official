import React, { useState, useEffect } from "react";
import Navbar from "@/Components/Navbar";
import { Link } from "@inertiajs/react";
import ProductsNav from "@/Components/ProductsNav";
import "../../css/Products.css";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Loading from "@/Components/Loading";
import ProductRating from "@/Components/ProductRating";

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

    // Fetch products based on the selected category and page
    const fetchProducts = async (categoryId = "", page = 1) => {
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
            console.log("data: ", data);

            // Check if data.data exists and is an array
            if (Array.isArray(data.data)) {
                setProducts(data.data); // Set products if data is an array
            } else {
                console.warn("data.data is not an array: ", data.data);
                setProducts([]); // Set products to empty if data is not an array
            }
            console.log("setProducts: ", products);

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
            {/* Pass function to ProductsNav */}
            <div className="products-page">
                {products.length > 0 ? (
                    <div className="product-grid">
                        {products.map((product) => (
                            <div
                                className="product-card"
                                key={product.product_id}
                            >
                                <Link href={`/products/${product.product_id}`}>
                                    <div className="product-card-content">
                                        <div className="product-image-container">
                                            <img
                                                src={
                                                    product.image_product?.[0]
                                                        ?.path ||
                                                    "../../images/digital-picture.png"
                                                }
                                                alt={
                                                    product.name ||
                                                    "Product image"
                                                }
                                                className="product-image"
                                            />
                                        </div>
                                        <h2 className="product-name">
                                            {product.name}
                                        </h2>
                                        <p className="product-price">
                                            {product.price} zł
                                        </p>
                                        <ProductRating
                                            productId={product.product_id}
                                        />
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>Brak produktów do wyświetlenia.</p>
                )}

                {/* Pagination for products */}
                {pagination.total > 0 && (
                    <div className="pagination-container">
                        <Stack spacing={2} className="pagination">
                            <Pagination
                                count={pagination.last_page}
                                page={pagination.current_page}
                                onChange={handlePageChange}
                                shape="rounded"
                                variant="outlined"
                                sx={{
                                    "& .MuiPaginationItem-root": {
                                        backgroundColor: "rgb(238, 238, 238)",
                                        color: "black",
                                    },
                                    "& .MuiPaginationItem-root.Mui-selected": {
                                        backgroundColor: "rgb(238, 238, 238)",
                                        color: "black",
                                    },
                                    "& .MuiPaginationItem-root:hover": {
                                        backgroundColor:
                                            "rgba(255, 255, 255, 0.1)",
                                    },
                                }}
                            />
                        </Stack>
                    </div>
                )}
            </div>
        </>
    );
}
