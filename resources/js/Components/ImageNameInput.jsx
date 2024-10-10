import React, { useState } from "react";

const ImageNameInput = ({ onImageChange }) => {
    const [imagePreviews, setImagePreviews] = useState([]);
    const [error, setError] = useState("");

    const handleImageChange = (event) => {
        const files = Array.from(event.target.files);
        setError("");

        if (imagePreviews.length + files.length > 10) {
            setError("Możesz przesłać maksymalnie 10 zdjęć.");
            return;
        }

        const validFiles = files.filter((file) => {
            if (file.size > 1.5 * 1024 * 1024) {
                setError(`Plik ${file.name} jest za duży. Maksymalny rozmiar to 1,5 MB.`);
                return false;
            }
            return true;
        });

        if (validFiles.length === 0) {
            return;
        }

        const previews = validFiles.map((file) => {
            const reader = new FileReader();
            return new Promise((resolve) => {
                reader.onloadend = () => {
                    resolve({ file, preview: reader.result });
                };
                reader.readAsDataURL(file);
            });
        });

        Promise.all(previews).then((previewsData) => {
            const newImages = [...imagePreviews, ...previewsData];
            setImagePreviews(newImages);
            // Przesyłanie tablicy plików do komponentu nadrzędnego
            onImageChange(newImages.map((img) => img.file)); 
        });
    };

    const handleRemoveImage = (index) => {
        const updatedImages = imagePreviews.filter((_, i) => i !== index);
        setImagePreviews(updatedImages);
        onImageChange(updatedImages.map((img) => img.file)); // Przesyłanie zaktualizowanej tablicy plików
    };

    const handleSetMainImage = (index) => {
        const updatedImages = [...imagePreviews];
        const [mainImage] = updatedImages.splice(index, 1);
        updatedImages.unshift(mainImage);
        setImagePreviews(updatedImages);
        onImageChange(updatedImages.map((img) => img.file)); // Przesyłanie zaktualizowanej tablicy plików
    };

    return (
        <div>
            <div className="form-group">
                <label>Wybierz zdjęcia (do 10):</label>
                <div className="input-image">
                    <input
                        type="file"
                        name="image_name[]"
                        accept=".jpg, .jpeg, .png"
                        multiple
                        onChange={handleImageChange}
                    />
                    {error && <div className="error-message">{error}</div>}

                    <p>
                        Liczba wybranych zdjęć: {imagePreviews.length} / 10
                    </p>

                    {imagePreviews.length > 0 && (
                        <div className="image-previews" style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "flex-start" }}>
                            <div className="main-image" style={{ position: "relative", display: "inline-block" }}>
                                <h5>Główne zdjęcie:</h5>
                                <img
                                    src={imagePreviews[0].preview}
                                    alt="Główne zdjęcie"
                                    style={{
                                        width: "200px",
                                        height: "auto",
                                        border: "4px solid blue",
                                    }}
                                />
                                <span
                                    style={{
                                        position: "absolute",
                                        top: "25px",
                                        background: "red",
                                        color: "white",
                                        cursor: "pointer",
                                        right: "1px",
                                        padding: "5px",
                                        fontSize: "10px",
                                    }}
                                    onClick={() => handleRemoveImage(0)}
                                >
                                    X
                                </span>
                            </div>

                            <div className="other-images" style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                                {imagePreviews.map((image, index) =>
                                    index !== 0 && (
                                        <div key={index} style={{ position: "relative", display: "inline-block" }}>
                                            <h5>Pozostałe zdjęcia:</h5>
                                            <img
                                                src={image.preview}
                                                alt={`Zdjęcie ${index + 1}`}
                                                style={{
                                                    width: "150px",
                                                    height: "auto",
                                                    border: "1px solid #ccc",
                                                }}
                                            />
                                            <span
                                                style={{
                                                    position: "absolute",
                                                    top: "25px",
                                                    right: "1px",
                                                    background: "red",
                                                    color: "white",
                                                    cursor: "pointer",
                                                    padding: "5px",
                                                    fontSize: "10px",
                                                }}
                                                onClick={() => handleRemoveImage(index)}
                                            >
                                                X
                                            </span>
                                            <button
                                                style={{
                                                    position: "absolute",
                                                    top: "25px",
                                                    right: "30px",
                                                    padding: "5px",
                                                    fontSize: "10px",
                                                    backgroundColor: "#007bff",
                                                    color: "white",
                                                    border: "none",
                                                    cursor: "pointer",
                                                    borderRadius: "4px",
                                                }}
                                                onClick={() => handleSetMainImage(index)}
                                            >
                                                Ustaw jako główne
                                            </button>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ImageNameInput;
