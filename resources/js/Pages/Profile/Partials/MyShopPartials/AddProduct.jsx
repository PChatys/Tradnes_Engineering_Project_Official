import React, { useState, useEffect } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import "../../../../../css/MyShop.css";
import ImageNameInput from "../../../../Components/ImageNameInput";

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
    });

    const [imageFiles, setImageFiles] = useState([]); // Tablica plików
    const [imageNames, setImageNames] = useState([]); // Tablica nazw obrazów
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        setProductData((prevData) => ({
            ...prevData,
            seller_id: sellerId,
        }));
    }, [sellerId]);

    useEffect(() => {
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

    const handleImageChange = (files) => {
        setImageFiles(files); // Ustaw pliki obrazu
        const names = Array.from(files).map((file) => file.name); // Zbieranie nazw plików
        setImageNames(names); // Ustaw nazwy obrazów
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!productData.seller_id) {
            setError("ID sprzedawcy jest wymagane!");
            return;
        }

        if (imageNames.length === 0) {
            setError("Nazwa obrazu jest wymagana!");
            return;
        }

        if (imageFiles.length === 0) {
            setError("Plik obrazu jest wymagany!");
            return;
        }

        // Post the product data
        try {
            const formData = new FormData();
            Object.keys(productData).forEach((key) => {
                formData.append(key, productData[key]);
            });

            // Dodanie wszystkich plików do formData
            Array.from(imageFiles).forEach((file) => {
                formData.append("image_file[]", file); // Użyj 'image_file[]' dla wielu plików
            });

            // Dodanie nazw obrazów do formData jako tablica
            imageNames.forEach((name) => {
                formData.append("image_name[]", name); // Użyj 'image_name[]' dla wielu nazw
            });

            const response = await axios.post("/api/products/add", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            if (response.data.success) {
                setError("");
                onProductAdded();
                onClose();
            } else {
                setError("Błąd: " + response.data.message);
            }
        } catch (error) {
            console.error("Failed to add product:", error.response.data);
            setError(
                "Błąd: " +
                    (error.response?.data.message || "Wystąpił nieoczekiwany błąd.")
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

                    <ImageNameInput
                        imageNames={imageNames} // Zmienione z imageName na imageNames
                        onImageChange={handleImageChange} // Przekazanie nowej funkcji do zmiany
                    />

                    <button type="submit" className="btn btn-primary">
                        Dodaj Produkt
                    </button>
                </form>
            </div>
        </div>
    );
}
