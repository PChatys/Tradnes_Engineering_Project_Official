// src/Pages/Products.jsx
import React, { useState, useEffect, useRef } from "react";
import Navbar from "@/Components/Navbar";
import { Link } from "@inertiajs/react";
import ProductsNav from "@/Components/ProductsNav";
import CategoryContainer from "@/Components/CategoryContainer";
import "../../css/Products.css";

export default function Products({ auth }) {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [isCategoryContainerOpen, setCategoryContainerOpen] = useState(false);
    const categoryContainerRef = useRef(null);

    const fetchProducts = async (category = "") => {
        const endpoint = category
            ? `/api/products/list_category/${category}`
            : "/api/products/list";
        try {
            const response = await fetch(endpoint);
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await fetch("/api/categories/list");
            const data = await response.json();
            setCategories(data);
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const handleCategoryChange = (category) => {
        setSelectedCategory(category);
        fetchProducts(category);
        setCategoryContainerOpen(false);
    };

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
                {products.length > 0 ? (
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
                                                //    product.image_products[0]
                                                //        ?.path ||
                                                "../../images/digital-picture.png"
                                            }
                                            alt={product.name}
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
            </div>
        </>
    );
}
