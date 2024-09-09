import React from "react";
import { Link } from "@inertiajs/react";

export default function MyShopNav() {
    return (
        <div className="myShop-nav">
            <div className="myShop-nav-links">
                <Link className="myShop-link" href={route("add-product")}>
                    Dodaj Produkt
                </Link>
            </div>
        </div>
    );
}
