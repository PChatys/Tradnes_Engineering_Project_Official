import React from "react";
import "../../../css/ProductGallery.css";

const ProductGallery = ({
    selectedImage,
    setSelectedImage,
    currentImageIndex,
    setCurrentImageIndex,
    galleryStartIndex,
    setGalleryStartIndex,
    product,
}) => {
    const handleImageClick = (imagePath, index) => {
        setSelectedImage(imagePath);
        setCurrentImageIndex(index);
    };

    const handleNextImage = () => {
        if (currentImageIndex < product.image_product.length - 1) {
            const nextIndex = currentImageIndex + 1;
            setSelectedImage(product.image_product[nextIndex].path);
            setCurrentImageIndex(nextIndex);
        }
    };

    const handlePrevImage = () => {
        if (currentImageIndex > 0) {
            const prevIndex = currentImageIndex - 1;
            setSelectedImage(product.image_product[prevIndex].path);
            setCurrentImageIndex(prevIndex);
        }
    };

    const handleNextGallery = () => {
        if (galleryStartIndex < product.image_product.length - 4) {
            setGalleryStartIndex(galleryStartIndex + 1);
        }
    };

    const handlePrevGallery = () => {
        if (galleryStartIndex > 0) {
            setGalleryStartIndex(galleryStartIndex - 1);
        }
    };

    return (
        <div>
            {/* Display selected image with arrows */}
            <div className="product-detail-image-container">
                <button
                    className="left-arrow"
                    onClick={handlePrevImage}
                    disabled={currentImageIndex === 0}
                >
                    &lt;
                </button>
                <img
                    src={selectedImage || "/images/digital-picture.png"}
                    alt={product.name}
                    className="product-detail-image"
                />
                <button
                    className="right-arrow"
                    onClick={handleNextImage}
                    disabled={
                        currentImageIndex === product.image_product.length - 1
                    }
                >
                    &gt;
                </button>
            </div>

            {/* Gallery container for all product images with scrolling arrows */}
            <div className="product-image-gallery">
                {galleryStartIndex > 0 && (
                    <button
                        className="gallery-arrow left-arrow-gallery"
                        onClick={handlePrevGallery}
                    >
                        &lt;
                    </button>
                )}
                {product.image_product
                    ?.slice(galleryStartIndex, galleryStartIndex + 4)
                    .map((image, index) => (
                        <div
                            key={index}
                            className={`product-image-thumbnail ${
                                galleryStartIndex + index === currentImageIndex
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                handleImageClick(
                                    image.path,
                                    galleryStartIndex + index
                                )
                            }
                        >
                            <img
                                src={image.path}
                                alt={image.image_name}
                                className="thumbnail-image"
                            />
                        </div>
                    ))}
                {galleryStartIndex + 4 < product.image_product.length && (
                    <button
                        className="gallery-arrow right-arrow-gallery"
                        onClick={handleNextGallery}
                    >
                        &gt;
                    </button>
                )}
            </div>
        </div>
    );
};

export default ProductGallery;
