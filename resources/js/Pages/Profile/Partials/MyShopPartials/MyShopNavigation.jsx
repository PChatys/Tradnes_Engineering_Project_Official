import React, { useState } from "react";
import { Link } from "@inertiajs/react";
import AddProduct from "@/Pages/Profile/Partials/MyShopPartials/AddProduct";

export default function MyShopNavigation({ sellerId, onProductAdded }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddProductClick = () => {
        setIsModalOpen(true);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
    };

    return (
        <div className="myshop-left-container">
            <div className="navigation">
                <h1>Mój sklep</h1>
                <Link href={route("shop.index")} className="myShop-link">
                    Moje produkty
                </Link>
                <button className="myShop-link" onClick={handleAddProductClick}>
                    Dodaj Produkt
                </button>
                <Link href={route("shop.opinions")} className="myShop-link">
                    Opinie
                </Link>
            </div>

            {isModalOpen && (
                <AddProduct
                    sellerId={sellerId}
                    onClose={handleModalClose}
                    onProductAdded={onProductAdded}
                />
            )}
        </div>
    );
}
