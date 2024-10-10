import React, { useState } from "react";

const ImageNameInput = ({ imageName, onChange, onImageChange }) => {
    const [imagePreview, setImagePreview] = useState(null);
    const [error, setError] = useState("");

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        setError("");

        if (file) {
            // Check if the file is an image
            if (file.size > 1.5 * 1024 * 1024) {
                setError("Plik jest za duży. Maksymalny rozmiar to 1,5 MB.");
                setImagePreview(null); //Reset the image preview
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result); // Set the image preview
            };
            reader.readAsDataURL(file);
            onImageChange(file); // Pass the file to the parent component
        } else {
            setError("Nie wybrano pliku."); // Handle the case when the file is null
        }
    };

    return (
        <div>
            <div className="form-group">
                <label>Wybierz zdjęcie:</label>
                <div className="input-image">
                    <input
                        type="file"
                        name="image_name"
                        accept=".jpg, .jpeg, .png" // Accept only jpg, jpeg, and png images
                        onChange={handleImageChange} // Handle file changes
                    />
                    {error && <div className="error-message">{error}</div>}{" "}
                    {imagePreview && (
                        <div className="image-preview">
                            <h4>Podgląd obrazu:</h4>
                            <img
                                src={imagePreview}
                                alt="Podgląd"
                                style={{ width: "150px", height: "auto" }}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ImageNameInput;
