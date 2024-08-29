import React from "react";
import "../../css/ProductDetail.css";

const ProductDetail = ({ product, onClose }) => {
    if (!product) return null; // If no product, render nothing

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>
                    &times;
                </button>
                <img
                    src={
                        product.image_products[0]?.path ||
                        "../../images/digital-picture.png"
                    }
                    alt={product.name}
                    className="modal-product-image"
                />
                <h1 className="modal-product-name">{product.name}</h1>
                <p className="modal-product-price">{product.price} zł</p>
                <p className="modal-product-quantity">
                    Ilość: {product.quantity}
                </p>
                <p className="modal-product-condition">
                    Stan: {product.condition}
                </p>
                <p className="modal-product-description">
                    {product.description}
                </p>
                <p className="modal-product-category">
                    Kategoria: {product.category.name}
                </p>
            </div>
        </div>
    );
};

export default ProductDetail;
