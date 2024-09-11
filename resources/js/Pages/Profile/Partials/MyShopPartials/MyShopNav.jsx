import React from "react";
import { Link } from "@inertiajs/react";

export default function MyShopNav({ user }) {
    return (
        <div className="myShop-nav">
            <div className="myShop-nav-content">
                <p>{user.shopName || "Mój sklep"}</p>
                <p>|</p>
                <div className="myShop-nav-links">
                    <Link className="myShop-link" href={route("add-product")}>
                        Dodaj Produkt
                    </Link>
                </div>
            </div>
        </div>
    );
}
