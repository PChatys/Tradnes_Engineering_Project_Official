import React, { useState, useEffect } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import "../../../../../css/MyShop.css";

export default function AddProduct({
    auth,
    sellerId,
    onClose,
    onProductAdded,
}) {
    const [productData, setProductData] = useState({
        seller_id: sellerId,
        name: "",
        price: "",
        quantity: "",
        condition: "",
        description: "",
        category_id: "",
        image_name: "", // Image name
        image_file: null, // Image file
    });

    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        // Initialize seller_id in the productData
        setProductData((prevData) => ({
            ...prevData,
            seller_id: sellerId,
        }));
    }, [sellerId]);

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
        const { name, value, type, files } = e.target;
        if (type === "file") {
            // Set image_file to the selected file
            setProductData((prevData) => ({
                ...prevData,
                image_file: files[0], // Store the file object
                image_name: files[0]?.name || "", // Set image_name to the filename
            }));
        } else {
            setProductData((prevData) => ({
                ...prevData,
                [name]: value,
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate product data before submitting
        if (!productData.seller_id) {
            setError("ID sprzedawcy jest wymagane!");
            return;
        }
        if (!productData.image_file) {
            setError("Obrazek jest wymagany!");
            return;
        }

        // Create FormData to send both text and file
        const formData = new FormData();
        for (const key in productData) {
            formData.append(key, productData[key]);
        }

        // Post the product data
        try {
            const response = await axios.post("/api/products/add", formData, {
                headers: {
                    "Content-Type": "multipart/form-data", // Set content type for FormData
                },
            });
            if (response.data.success) {
                setError("");
                onProductAdded(); // Notify the parent component
                onClose(); // Close the modal
            } else {
                setError("Błąd: " + response.data.message);
            }
        } catch (error) {
            console.error("Failed to add product:", error.response.data);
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

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-content">
                <FontAwesomeIcon
                    icon={faTimes}
                    className="modal-close-icon"
                    onClick={onClose}
                />

                <h2>Dodaj Nowy Produkt</h2>
                {error && <div className="error-message">{error}</div>}
                <form onSubmit={handleSubmit}>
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

                    <div className="form-group">
                        <label>Plik obrazka:</label>
                        <input
                            type="file"
                            name="image_file"
                            accept=".jpg,.jpeg,.png"
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="text"
                            name="image_name"
                            value={productData.image_name}
                            readOnly
                            required
                            style={{ display: "none" }}
                        />
                    </div>
                    <button type="submit">Dodaj Produkt</button>
                </form>
            </div>
        </div>
    );
}
