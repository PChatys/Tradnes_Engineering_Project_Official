import React, { useState, useEffect } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import "../../../../../css/MyShop.css";
import ImageNameInput from "../../../../Components/ImageNameInput";

export default function EditProduct({
    product,
    onClose,
    onProductUpdated,
    sellerId,
}) {
    const [productData, setProductData] = useState({
        seller_id: sellerId,
        name: product.name || "",
        price: product.price || "",
        quantity: product.quantity || "",
        condition: product.condition || "",
        description: product.description || "",
        category_id: product.category_id || "",
        image_name: product.image_name || "",
    });

    const [imageFile, setImageFile] = useState(null); // Set the image file
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        // Fetch categories
        const fetchCategories = async () => {
            try {
                const response = await axios.get("/api/categories/list");
                setCategories(response.data);
            } catch (error) {
                console.error("Failed to fetch categories:", error);
                setError("Błąd podczas pobierania kategorii.");
            }
        };

        fetchCategories();
    }, []);

    const handleChange = (e) => {
        setProductData({ ...productData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate product data before submitting
        if (!productData.name || !productData.price || !productData.quantity) {
            setError("Wszystkie pola są wymagane!");
            return;
        }

        

        // Post the updated product data
        try {
            const formData = new FormData();
            Object.keys(productData).forEach((key) => {
                formData.append(key, productData[key]);
            });
            if (imageFile) {
                formData.append("image_file", imageFile); // Add the image file to the form data if changed
            }

            const response = await axios.put(
                `/api/products/update/${product.product_id}`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );
            if (response.data.success) {
                setError("");
                onProductUpdated(); // Notify parent to refresh product list
            } else {
                setError("Błąd: " + response.data.message);
            }
        } catch (error) {
            console.error("Failed to update product:", error.response.data);
            setError(
                "Błąd: " +
                    (error.response?.data.message ||
                        "Wystąpił nieoczekiwany błąd.")
            );
        }
    };

    const handleOverlayClick = (e) => {
        if (e.target.classList.contains("modal-overlay")) {
            onClose();
        }
    };

    const handleImageChange = (file) => {
        setImageFile(file); // Set the image file
        setProductData((prevData) => ({
            ...prevData,
            image_name: file.name, // Set the image name
        }));
    };

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-content">
                <FontAwesomeIcon
                    icon={faTimes}
                    className="modal-close-icon"
                    onClick={onClose}
                />

                <h2>Edytuj Produkt</h2>
                {error && <div className="error-message">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Seller ID:</label>
                        <input
                            type="text"
                            name="sellerId"
                            value={sellerId}
                            required
                            readOnly
                        />
                    </div>
                    <div className="form-group">
                        <label>Nazwa Produktu:</label>
                        <input
                            type="text"
                            name="name"
                            value={productData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Cena:</label>
                            <input
                                type="number"
                                name="price"
                                value={productData.price}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Ilość:</label>
                            <input
                                type="number"
                                name="quantity"
                                value={productData.quantity}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Stan:</label>
                            <select
                                name="condition"
                                value={productData.condition}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Wybierz stan</option>
                                <option value="nowy">Nowy</option>
                                <option value="używany">Używany</option>
                            </select>
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Opis:</label>
                        <textarea
                            name="description"
                            value={productData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Kategoria:</label>
                        <select
                            name="category_id"
                            value={productData.category_id}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Wybierz kategorię</option>
                            {categories.map((category) => (
                                <option
                                    key={category.category_id}
                                    value={category.category_id}
                                >
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <ImageNameInput
                        imageName={productData.image_name}
                        onChange={handleChange}
                        onImageChange={handleImageChange}
                    />

                    <button type="submit" className="btn btn-primary">
                        Zaktualizuj Produkt
                    </button>
                </form>
            </div>
        </div>
    );
}
