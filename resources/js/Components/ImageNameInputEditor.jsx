import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faTimes,
    faArrowLeft,
    faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

export default function ImageNameInputEditor({
    imageName,
    imagePaths,
    onImageChange,
    onImageOrderChange,
    onDeleteImage,
}) {
    const [newImages, setNewImages] = useState([]);
    const [error, setError] = useState("");
    const [localImageNames, setLocalImageNames] = useState(imageName);
    const [localImagePaths, setLocalImagePaths] = useState(imagePaths);

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        const currentImageCount = localImageNames.length; // Count existing and currently uploading images

        // Check if total image count exceeds the limit
        if (currentImageCount + files.length > 10) {
            setError("Łączna liczba zdjęć nie może przekroczyć 10.");
            return;
        }

        const oversizedFiles = files.filter(
            (file) => file.size > 1.5 * 1024 * 1024
        );
        if (oversizedFiles.length > 0) {
            setError("Zdjęcia nie mogą być większe niż 1,5 MB.");
            return;
        }

        // Update state for new images
        const updatedNewImages = [...newImages, ...files];
        const updatedNames = [
            ...localImageNames,
            ...files.map((file) => file.name),
        ];
        const updatedPaths = [
            ...localImagePaths,
            ...files.map((file) => URL.createObjectURL(file)),
        ];

        setNewImages(updatedNewImages);
        setLocalImageNames(updatedNames);
        setLocalImagePaths(updatedPaths);
        onImageChange(updatedNames); // Update images in the parent component
        setError(""); // Reset error
    };

    const handleDelete = (index, e) => {
        e.preventDefault();

        const updatedNames = [...localImageNames];
        const updatedPaths = [...localImagePaths];
        console.log(
            "Index: ",
            index,
            "LocalImageNames: ",
            localImageNames[index].endsWith(".webp")
        );
        if (localImageNames[index].endsWith(".webp")) {
            console.log("Usuwam z istniejących");
            // Remove from existing images
            updatedNames.splice(index, 1);
            updatedPaths.splice(index, 1);
        } else {
            console.log("Usuwam z nowych");
            // Remove from new images

            let index_new_image = 0;
            for (let i = 0; i < newImages.length; i++) {
                console.log(
                    "NewImages: ",
                    newImages[i].name,
                    "LocalImageNames: ",
                    localImageNames[index]
                );
                if (newImages[i].name === localImageNames[index]) {
                    index_new_image = i;
                    break;
                }
            }
            console.log("Index_new_image: ", index_new_image);
            const updatedNewImages = [...newImages];
            updatedNewImages.splice(index_new_image, 1);
            updatedNames.splice(index, 1);
            updatedPaths.splice(index, 1);
            setNewImages(updatedNewImages);
        }

        setLocalImageNames(updatedNames);
        setLocalImagePaths(updatedPaths);
        onDeleteImage(updatedNames, updatedPaths, newImages); // Pass updated paths to parent
    };

    const handleOrderChange = (startIndex, endIndex, e) => {
        e.preventDefault();

        if (endIndex < 0 || endIndex >= localImageNames.length) {
            console.warn("Nieprawidłowy indeks dla przesunięcia");
            return;
        }
        console.log(
            "LocalImageNames: ",
            localImageNames,
            "NewImages: ",
            newImages
        );
        const resultNames = [...localImageNames];
        const resultPaths = [...localImagePaths];

        const [removedName] = resultNames.splice(startIndex, 1);
        const [removedPath] = resultPaths.splice(startIndex, 1);

        resultNames.splice(endIndex, 0, removedName);
        resultPaths.splice(endIndex, 0, removedPath);

        setLocalImageNames(resultNames);
        setLocalImagePaths(resultPaths);
        onImageOrderChange(resultNames, resultPaths);
    };

    return (
        <div className="image-name-input">
            {error && <div className="error-message">{error}</div>}
            <div className="form-group">
                <label>Ilość zdjęć: {localImageNames.length}/10</label>
                <div className="input-image">
                    {error && <div className="error-message">{error}</div>}
                    <div className="other-images-container">
                        <div className="other-image-grid">
                            {localImageNames.map((image, index) => (
                                <div key={index} className="other-images">
                                    <img
                                        src={localImagePaths[index]}
                                        alt={image}
                                    />
                                    <FontAwesomeIcon
                                        icon={faTimes}
                                        className="remove-button"
                                        onClick={(e) => handleDelete(index, e)}
                                    />

                                    {index > 0 && (
                                        <>
                                            <span
                                                className="main-image-button"
                                                onClick={(e) =>
                                                    handleOrderChange(
                                                        index,
                                                        0,
                                                        e
                                                    )
                                                }
                                            >
                                                Ustaw jako główne
                                            </span>
                                            <FontAwesomeIcon
                                                icon={faArrowLeft}
                                                className="left-button"
                                                onClick={(e) =>
                                                    handleOrderChange(
                                                        index,
                                                        index - 1,
                                                        e
                                                    )
                                                }
                                            />
                                        </>
                                    )}
                                    {index < localImageNames.length - 1 && (
                                        <FontAwesomeIcon
                                            icon={faArrowRight}
                                            className="right-button"
                                            onClick={(e) =>
                                                handleOrderChange(
                                                    index,
                                                    index + 1,
                                                    e
                                                )
                                            }
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                    <input
                        type="file"
                        name="image_name[]"
                        accept=".jpg, .jpeg, .png"
                        multiple
                        onChange={handleFileChange}
                    />
                </div>
            </div>
        </div>
    );
}
