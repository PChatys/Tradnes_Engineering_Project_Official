import React, { useState, useEffect } from "react";
import axios from "axios";
import Footer from "@/Components/Footer";
import MyShopNavbar from "./Profile/Partials/MyShopPartials/MyShopNavbar";
import Loading from "@/Components/Loading";
import Toast from "@/Components/Toast";
import LoadingDots from "@/Components/LoadingDots";
import MyShopNavigation from "./Profile/Partials/MyShopPartials/MyShopNavigation";
import ImageNameInput from "@/Components/ImageNameInput";

export default function MyShopAddProduct({ auth }) {
    const [loading, setLoading] = useState(true);
    const [toastType, setToastType] = useState(null);
    const [toastMessage, setToastMessage] = useState("");
    const [error, setError] = useState(null);
    const [sellerId, setSellerId] = useState(null);
    const [productData, setProductData] = useState({
        seller_id: sellerId,
        name: "",
        price: "",
        quantity: "",
        condition: "",
        description: "",
        category_id: "",
    });
    const [imageFiles, setImageFiles] = useState([]); // Table of image files
    const [imageNames, setImageNames] = useState([]); // Table of image names
    const [categories, setCategories] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const triggerToast = (type, message) => {
        setToastType(null);
        setToastMessage("");

        setTimeout(() => {
            setToastType(type);
            setToastMessage(message);
        }, 100);
    };

    useEffect(() => {
        const fetchSellerInfo = async () => {
            setLoading(true);
            try {
                const response = await axios.get(
                    `/api/sellers/show?user_id=${auth.user.id}`
                );
                if (response.data.success && response.data.seller) {
                    setSellerId(response.data.seller.seller_id);
                } else {
                    setError("Nie znaleziono sprzedawcy.");
                    triggerToast("error", "Nie znaleziono sprzedawcy.");
                }
            } catch (error) {
                console.error("Failed to fetch seller information:", error);
                setError("Błąd podczas pobierania informacji o sprzedawcy.");
                triggerToast(
                    "error",
                    "Błąd podczas pobierania informacji o sprzedawcy."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchSellerInfo();
    }, [auth.user.id]);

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
                triggerToast("error", "Błąd podczas pobierania kategorii.");
            }
        };

        fetchCategories();
    }, []);

    const handleChange = (e) => {
        setProductData({ ...productData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (files) => {
        setImageFiles(files);
        const names = Array.from(files).map((file) => file.name);
        setImageNames(names);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true); // Set loading state to true on form submission

        if (!productData.seller_id) {
            setError("ID sprzedawcy jest wymagane!");
            triggerToast("warning", "ID sprzedawcy jest wymagane!");
            setIsSubmitting(false); // Reset loading state
            return;
        }

        if (imageNames.length === 0) {
            setError("Dodaj zdjęcie produktu!");
            triggerToast("warning", "Dodaj zdjęcie produktu!");
            setIsSubmitting(false); // Reset loading state
            return;
        }

        if (imageFiles.length === 0) {
            setError("!");
            triggerToast("warning", "!");
            setIsSubmitting(false); // Reset loading state
            return;
        }

        try {
            const formData = new FormData();
            Object.keys(productData).forEach((key) => {
                formData.append(key, productData[key]);
            });

            Array.from(imageFiles).forEach((file) => {
                formData.append("image_file[]", file);
            });

            imageNames.forEach((name) => {
                formData.append("image_name[]", name);
            });

            const response = await axios.post("/api/products/add", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            if (response.data.success) {
                setError("");
                triggerToast("success", "Produkt dodadny.");
                // Keep loading state until the redirection
                setTimeout(() => {
                    window.location.href = "/sklep/produkty"; // Redirect to shop.index on success
                }, 1000); // Optional delay for better UX (1 second)
            } else {
                setError("Błąd: " + response.data.message);
                triggerToast("error", "Błąd.");
                setIsSubmitting(false); // Reset loading state on error
            }
        } catch (error) {
            console.error("Failed to add product:", error.response.data);
            setError(
                "Błąd: " +
                    (error.response?.data.message ||
                        "Wystąpił nieoczekiwany błąd.")
            );
            triggerToast("error", "Wystąpił nieoczekiwany błąd.");
            setIsSubmitting(false); // Reset loading state on error
        }
    };

    if (loading) {
        return (
            <>
                <MyShopNavbar user={auth.user} sellerId={sellerId} />
                <div className="myshop-container">
                    <MyShopNavigation sellerId={sellerId} />
                    <div className="myshop-right-container">
                        <div className="modal-content">
                            <Loading />
                        </div>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <>
            <MyShopNavbar user={auth.user} sellerId={sellerId} />
            <div className="myshop-container">
                <MyShopNavigation sellerId={sellerId} />
                <div className="myshop-right-container">
                    <div className="modal-content">
                        <h1>Dodaj Nowy Produkt</h1>
                        {/* {error && <div className="error-message">{error}</div>} */}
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
                                <label>Kategoria:</label>
                                <select
                                    name="category_id"
                                    value={productData.category_id}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Wybierz kategorię</option>
                                    {categories.map((mainCategory) =>
                                        mainCategory.group_category.map((groupCategory) =>
                                            groupCategory.category.map((category) => (
                                                <option
                                                    key={category.category_id}
                                                    value={category.category_id}
                                                >
                                                {category.name}
                                                </option>
                                                ))
                                            )
                                        )}
                                </select>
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

                            <ImageNameInput
                                imageNames={imageNames}
                                onImageChange={handleImageChange}
                            />

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={isSubmitting} // Disable button while submitting
                            >
                                {isSubmitting ? (
                                    <span className="loading-spinner">
                                        <LoadingDots />
                                    </span>
                                ) : (
                                    "Dodaj Produkt"
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
            <Toast type={toastType} message={toastMessage} />
        </>
    );
}
