import React, { useState, useEffect } from "react";
import Navbar from "@/Components/Navbar";
import ProductDetail from "../Components/ProductDetail";
import "../../css/Products.css";

export default function Products({ auth }) {
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null); // Storage status of the selected product
    const [isModalOpen, setIsModalOpen] = useState(false); // State for controlling modal window

    // Function to fetch products from API
    const fetchProducts = async () => {
        try {
            const response = await fetch("/api/products/list");
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    // Fetch products when the component is mounted
    useEffect(() => {
        fetchProducts();
    }, []);

    const openModal = (product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
    };

    return (
        <>
            <Navbar user={auth.user} />
            <div className="products-page">
                <h1 className="text-xl font-bold mb-4">Lista Produktów</h1>
                {products.length > 0 ? (
                    <div className="product-grid">
                        {products.map((product) => (
                            <div
                                className="product-card"
                                key={product.id}
                                onClick={() => openModal(product)} // Open details by clicking on the product
                            >
                                <div className="product-card-content">
                                    <img
                                        src={
                                            product.image_products[0]?.path ||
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
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>Brak produktów do wyświetlenia.</p>
                )}
                {isModalOpen && (
                    <ProductDetail
                        product={selectedProduct}
                        onClose={closeModal}
                    />
                )}
            </div>
        </>
    );
}
