import React from "react";
import { Link } from "@inertiajs/react";

export default function SellerShopNav({
    user,
    sellerId,
    categoryId,
    isCategoryContainerOpen,
    setCategoryContainerOpen,
}) {
    const shopName = user && user.shop ? user.shop.shopName : "Sklep"; // Default value if user or shopName is not available

    return (
        <div className="SellerShop-nav">
            <div className="SellerShop-nav-content">
                <p>{shopName}</p>
                <p>|</p>
                <div className="SellerShop-nav-links"></div>
            </div>
        </div>
    );
}
