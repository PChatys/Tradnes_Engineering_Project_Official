import React from "react";
import PropTypes from "prop-types";
import "@/../../resources/css/MyShop.css";

const ProductList = ({ products, onEdit, onDelete }) => {
    return (
        <div className="product-grid">
            {products.map((product) => (
                <div key={product.product_id} className="product-item">
                    <img
                        src={"/images/digital-picture.png"} // Placeholder image
                        //alt={product.image_products[0]?.image_name}
                        className="product-image"
                    />
                    <div className="product-info">
                        <h2 className="product-name">{product.name}</h2>
                        <p className="product-price">Cena: {product.price}</p>
                        <p className="product-quantity">
                            Ilość: {product.quantity}
                        </p>
                        <div className="product-actions">
                            <button
                                onClick={() => onEdit(product.product_id)}
                                className="edit-button"
                            >
                                Edytuj
                            </button>
                            <button
                                onClick={() => onDelete(product.product_id)}
                                className="delete-button"
                            >
                                Usuń
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

ProductList.propTypes = {
    products: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number.isRequired,
            name: PropTypes.string.isRequired,
            price: PropTypes.string.isRequired,
            quantity: PropTypes.number.isRequired,
            description: PropTypes.string.isRequired,
            image_products: PropTypes.arrayOf(
                PropTypes.shape({
                    path: PropTypes.string.isRequired,
                    image_name: PropTypes.string.isRequired,
                })
            ),
        })
    ).isRequired,
    onEdit: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
};

export default ProductList;
