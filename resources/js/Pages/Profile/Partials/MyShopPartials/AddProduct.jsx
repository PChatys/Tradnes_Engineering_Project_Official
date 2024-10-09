import React, { useState, useEffect } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import "../../../../../css/MyShop.css";

export default function AddProduct({ auth, onClose, onProductAdded }) {
    const [productData, setProductData] = useState({
        seller_id: "",
        name: "",
        price: "",
        quantity: "",
        condition: "",
        description: "",
        category_id: "",
        image_name: "",
    });

    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");

    // Fetch seller information on component mount
    useEffect(() => {
        const userId = auth.user.id; // Adjust according to your auth structure
        axios
            .get(`/api/sellers/show?user_id=${userId}`)
            .then((response) => {
                const sellerData = response.data.seller; // Access seller from the response
                if (sellerData && sellerData.seller_id) {
                    setProductData((prevData) => ({
                        ...prevData,
                        seller_id: sellerData.seller_id, // Set seller_id in productData
                    }));
                } else {
                    setError("Seller ID is missing!");
                }
            })
            .catch((error) => {
                console.error("Failed to fetch seller ID:", error);
                setError("Failed to fetch seller information.");
            });
    }, [auth.user.id]); // Fetch seller ID when user ID changes

    useEffect(() => {
        axios
            .get("/api/categories/list")
            .then((response) => {
                setCategories(response.data);
            })
            .catch((error) => {
                console.error("Failed to fetch categories:", error);
            });
    }, []);

    const handleChange = (e) => {
        setProductData({ ...productData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!productData.seller_id) {
            setError("Seller ID is missing!");
            return;
        }

        axios
            .post("/api/products/add", productData)
            .then((response) => {
                alert("Produkt dodany pomyślnie!");
                setError("");
                onProductAdded();
                onClose();
            })
            .catch((error) => {
                console.error("Failed to add product:", error.response.data);
                setError("Błąd: " + error.response.data.message);
            });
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
                        <label>Nazwa obrazka:</label>
                        <input
                            type="text"
                            name="image_name"
                            value={productData.image_name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit">Dodaj Produkt</button>
                </form>
            </div>
        </div>
    );
}
