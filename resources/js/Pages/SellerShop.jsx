import React, { useEffect, useState } from "react";
import { usePage, Link } from "@inertiajs/react";
import axios from "axios";
import Navbar from "@/Components/Navbar";
import SellerShopNav from "../../../resources/js/Pages/Profile/Partials/SellerShopNav";
import CategoryContainer from "../../../resources/js/Components/CategoryContainer";
import "../../css/SellerShop.css";

export default function SellerShop({
    categoryId: initialCategoryId = null,
    sellerId,
}) {
    const { auth } = usePage().props;
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [categoryId, setCategoryId] = useState(initialCategoryId);
    const [categoryName, setCategoryName] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isCategoryContainerOpen, setCategoryContainerOpen] = useState(false);

    // Fetch categories and products
    const fetchCategoriesAndProducts = async (
        categoryIdToFetch = categoryId
    ) => {
        setLoading(true);
        try {
            let response;
            if (categoryIdToFetch) {
                response = await axios.get(
                    `/api/products/list_category/${categoryIdToFetch}`
                );
            } else {
                response = await axios.get(
                    `/api/products/list_seller/${sellerId}`
                );
            }

            setProducts(response.data);

            // Fetch categories to display category name
            const categoriesResponse = await axios.get(`/api/categories/list`);
            setCategories(categoriesResponse.data);

            if (categoryIdToFetch) {
                const category = categoriesResponse.data.find(
                    (cat) => cat.id === parseInt(categoryIdToFetch)
                );
                if (category) {
                    setCategoryName(category.name);
                }
            } else {
                setCategoryName("");
            }
        } catch (error) {
            console.error("Error fetching products or categories:", error);
            setError("Błąd podczas pobierania produktów.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategoriesAndProducts();
    }, [categoryId, sellerId]);

    const handleCategoryChange = (newCategoryId) => {
        setCategoryId(newCategoryId);
        setCategoryContainerOpen(false); // Close category list after selection
        fetchCategoriesAndProducts(newCategoryId);
    };

    if (loading) {
        return (
            <>
                <Navbar user={auth.user} />
                <p>Ładowanie produktów...</p>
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
            <SellerShopNav
                user={auth.user}
                sellerId={sellerId}
                categoryId={categoryId}
                isCategoryContainerOpen={isCategoryContainerOpen}
                setCategoryContainerOpen={setCategoryContainerOpen}
            />
            {isCategoryContainerOpen && (
                <CategoryContainer
                    categories={categories}
                    handleCategoryChange={handleCategoryChange}
                />
            )}
            <div className="products-page">
                <h1>
                    {categoryId ? `Produkty w kategorii: ${categoryName}` : ""}
                </h1>

                <div className="product-grid">
                    {products.length === 0 ? (
                        <p>Brak produktów do wyświetlenia.</p>
                    ) : (
                        products.map((product) => (
                            <div
                                key={product.product_id}
                                className="product-card"
                            >
                                <Link
                                    href={`/products/${product.product_id}`}
                                    className="product-card-link"
                                >
                                    <div className="product-card-content">
                                        <img
                                            src={
                                                product.image_products?.[0]
                                                    ?.path ||
                                                "/images/digital-picture.png"
                                            }
                                            alt={product.name}
                                            className="product-image"
                                        />
                                        <h2 className="product-name">
                                            {product.name}
                                        </h2>
                                        <p className="product-price">
                                            Cena: {product.price} zł
                                        </p>
                                    </div>
                                </Link>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    );
}
