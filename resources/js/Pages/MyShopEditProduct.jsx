import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../css/MyShop.css";
import MyShopNavigation from "./Profile/Partials/MyShopPartials/MyShopNavigation";
import ImageNameInputEditor from "@/Components/ImageNameInputEditor";
import MyShopNavbar from "./Profile/Partials/MyShopPartials/MyShopNavbar";
import Footer from "@/Components/Footer";
import Loading from "@/Components/Loading";

export default function MyShopEditProduct({
    productId,
    onProductUpdated,
    auth,
}) {
    const [productData, setProductData] = useState({
        seller_id: null, // Assuming the user id is available in auth
        name: "",
        price: "",
        quantity: "",
        condition: "",
        description: "",
        category_id: "",
        image_name: [],
        path: [],
    });
    const [sellerId, setSellerId] = useState(null);
    const [imageFiles, setImageFiles] = useState([]);
    const [imageNames, setImageNames] = useState([]);
    const [imagePaths, setImagePaths] = useState([]);
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const response = await axios.get(`/api/products/${productId}`);
                const product = response.data;
                setProductData({
                    ...product,
                    image_name:
                        product.image_product.map(
                            (image) => image.image_proper_name
                        ) || [],
                    path:
                        product.image_product.map((image) => image.path) || [],
                    seller_id: product.seller_id,
                });
                setSellerId(product.seller_id);
                setImageNames(
                    product.image_product.map(
                        (image) => image.image_proper_name
                    )
                );
                setImagePaths(product.image_product.map((image) => image.path));
            } catch (error) {
                setError("Błąd podczas pobierania danych produktu.");
            } finally {
                setLoading(false);
            }
        };

        const fetchCategories = async () => {
            try {
                const response = await axios.get("/api/categories/list");
                setCategories(response.data);
            } catch (error) {
                setError("Błąd podczas pobierania kategorii.");
            }
        };

        fetchProduct();
        fetchCategories();
    }, [productId, auth.user.id]);

    const handleChange = (e) => {
        setProductData({ ...productData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (files) => {
        setImageFiles(files);
        const names = Array.from(files).map((file) => file.name);
        setImageNames((prev) => [...prev, ...names]);
    };

    const handleImageOrderChange = (updatedImages, updatedPaths) => {
        setImageNames(updatedImages);
        setImagePaths(updatedPaths);
    };

    const handleDeleteImage = (updatedImages, updatedPaths) => {
        setImageNames(updatedImages);
        setImagePaths(updatedPaths);
    };

    // const handleMainImageChange = (mainImageIndex) => {
    //     const reorderedImages = [...imageNames];
    //     const reorderedPaths = [...imagePaths];
    //     const [mainImage] = reorderedImages.splice(mainImageIndex, 1);
    //     const [mainPath] = reorderedPaths.splice(mainImageIndex, 1);
    //     reorderedImages.unshift(mainImage);
    //     reorderedPaths.unshift(mainPath);
    //     setImageNames(reorderedImages);
    //     setImagePaths(reorderedPaths);
    // };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!productData.name || !productData.price || !productData.quantity) {
            setError("Wszystkie pola są wymagane!");
            return;
        }

        const imageArray = productData.image_name.join(",").split(",");
        if (imageArray.length === 0) {
            setError("Nazwa obrazu jest wymagana!");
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

            imageNames.forEach((name, index) => {
                formData.append("image_name_new[]", name);
<<<<<<< HEAD
                imagePaths[index] !== undefined
                    ? formData.append("image_path_new[]", imagePaths[index])
                    : formData.append("image_path_new[]", "");
=======
                formData.append("image_path[]", imagePaths[index]);
>>>>>>> b4f47d4792833f8b39623aa0fa85e1a596515b20
            });

            const response = await axios.put(
                `/api/products/update/${productId}`,
                productData
            );

            if (response.data.success) {
                const response2 = await axios.post(
                    `/api/products/update_photo/${productId}`,
                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );

                if (response2.data.success) {
                    setError("");
                    await fetchProduct();
                    onProductUpdated();
                } else {
                    setError(
                        "Błąd przy przesyłaniu zdjęć: " + response2.data.message
                    );
                }
            } else {
                setError("Błąd: " + response.data.message);
            }
        } catch (error) {
            setError(
                "Błąd: " +
                    (error.response?.data.message ||
                        "Wystąpił nieoczekiwany błąd.")
            );
        }
    };

    if (loading) {
        return <Loading />;
    }

    return (
        <>
            <MyShopNavbar user={auth.user} sellerId={sellerId} />
            <div className="myshop-container">
                <MyShopNavigation sellerId={sellerId} />
                <div className="myshop-right-container">
                    <div className="modal-content">
                        <h1>Edytuj Produkt</h1>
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
                                <label>Opis:</label>
                                <textarea
                                    name="description"
                                    value={productData.description}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <ImageNameInputEditor
                                imageName={imageNames}
                                imagePaths={imagePaths}
                                onImageChange={handleImageChange}
                                onImageOrderChange={handleImageOrderChange}
                                onDeleteImage={handleDeleteImage}
                            />

                            <button type="submit" className="btn btn-primary">
                                Zaktualizuj Produkt
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
