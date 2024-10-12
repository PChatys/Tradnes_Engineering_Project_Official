import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import axios from "axios";

export default function SellerShopNav({ sellerId }) {
    const [shopName, setShopName] = useState("Sklep");

    // Save sellerId to localStorage if available
    useEffect(() => {
        if (sellerId) {
            localStorage.setItem("sellerId", sellerId);
        }
    }, [sellerId]);

    return (
        <div className="SellerShop-nav">
            <div className="SellerShop-nav-content">
                <p>{shopName}</p>
                <p>|</p>
                <div className="SellerShop-nav-links">
                    <Link
                        className="SellerShop-link"
                        href={route("seller.shop", {
                            sellerId:
                                sellerId || localStorage.getItem("sellerId"),
                        })}
                    >
                        Wszystkie przedmioty
                    </Link>
                    <Link
                        className="SellerShop-link"
                        href={`/seller/${
                            sellerId || localStorage.getItem("sellerId")
                        }/opinions`}
                    >
                        Opinie
                    </Link>
                </div>
            </div>
        </div>
    );
}
