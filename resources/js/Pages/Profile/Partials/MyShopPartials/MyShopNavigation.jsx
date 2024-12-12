import React, { useState } from "react";
import { Link } from "@inertiajs/react";

export default function MyShopNavigation({ sellerId, onProductAdded }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="myshop-left-container">
            <div className="navigation">
                <h1>Mój sklep</h1>
                <Link href={route("shop.index")} className="myShop-link">
                    Moje produkty
                </Link>
                <Link href={route("shop.addProduct")} className="myShop-link">
                    Dodaj Produkt
                </Link>
                <Link href={route("shop.opinions")} className="myShop-link">
                    Opinie
                </Link>
                <Link href={route("shop.prizes")} className="myShop-link">
                    Punkty i nagrody
                </Link>
            </div>
        </div>
    );
}
