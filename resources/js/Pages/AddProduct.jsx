import React, { useState, useEffect } from "react";
import Navbar from "@/Components/Navbar";
import axios from "axios";
import "../../css/MyShop.css";

export default function AddProduct({ auth }) {
    const [productData, setProductData] = useState({
        seller_id: auth.user.seller ? auth.user.seller.seller_id : "", // Set seller_id from auth
        name: "",
        price: "",
        quantity: "",
        condition: "",
        description: "",
        category_id: "",
        image_name: "",
    });
    const [categories, setCategories] = useState([]);

    // Fetch categories on component mount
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
        console.log("Auth user:", auth.user);
        console.log(
            "Seller ID:",
            auth.user.seller ? auth.user.seller.seller_id : "Not available"
        );
        console.log("Submitting:", productData); // Check the seller_id value
        axios
            .post("/api/products/add", productData)
            .then((response) => {
                // Handle success, e.g., show a success message or redirect
                alert("Produkt dodany pomyślnie!");
            })
            .catch((error) => {
                // Handle error
                console.error("Failed to add product:", error);
            });
    };

    return (
        <>
            <Navbar user={auth.user} />
            <div className="add-product-form">
                <h1>Dodaj Nowy Produkt</h1>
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
        </>
    );
}
