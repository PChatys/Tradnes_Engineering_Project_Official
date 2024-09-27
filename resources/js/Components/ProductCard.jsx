import React from "react";
import { Link } from "@inertiajs/react";
import ProductRating from "@/Components/ProductRating";
import useInView from "@/Hooks/useInView";
import "../../css/ProductCard.css";

const ProductCard = ({ product }) => {
    const [ref, isInView] = useInView();
    return (
        <div className="product-card" key={product.product_id} ref={ref}>
            <Link href={`/products/${product.product_id}`}>
                <div className="product-card-content">
                    <div className="product-image-container">
                        <img
                            src={
                                product.image_product?.[0]?.path ||
                                "../../images/digital-picture.png"
                            }
                            alt={product.name || "Product image"}
                            className="product-image"
                        />
                    </div>
                    <h2 className="product-name">{product.name}</h2>
                    <p className="product-price">{product.price} zł</p>
                    {isInView && (
                        <ProductRating productId={product.product_id} />
                    )}
                </div>
            </Link>
        </div>
    );
};

export default ProductCard;
