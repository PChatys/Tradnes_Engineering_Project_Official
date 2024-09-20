import React from "react";
import { Link } from "@inertiajs/react";

export default function SellerShopNav({
    user,
    sellerId,
    categoryId,
    isCategoryContainerOpen,
    setCategoryContainerOpen,
}) {
    return (
        <div className="SellerShop-nav">
            <div className="SellerShop-nav-content">
                <p>{user.shopName || "Sklep"}</p>
                <p>|</p>
                <div className="SellerShop-nav-links">
                    {categoryId ? (
                        <Link
                            href={route("seller.shop", {
                                sellerId: sellerId,
                            })}
                        >
                            Wszystkie przedmioty sprzedającego
                        </Link>
                    ) : (
                        <button
                            onClick={() =>
                                setCategoryContainerOpen(
                                    (prevState) => !prevState
                                )
                            }
                            className={`category-select-button ${
                                isCategoryContainerOpen ? "open" : ""
                            }`}
                        >
                            Kategorie
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
