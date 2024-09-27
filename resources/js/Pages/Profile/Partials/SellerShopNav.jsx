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

    useEffect(() => {
        const fetchShopName = async () => {
            try {
                // Retrieve sellerId from localStorage if not provided via props
                const storedSellerId =
                    sellerId || localStorage.getItem("sellerId");

                if (!storedSellerId) {
                    throw new Error("SellerId is missing.");
                }

                const response = await axios.get(`/api/sellers/show`, {
                    params: { user_id: storedSellerId },
                });

                const sellerData = response.data.seller;
                if (sellerData && sellerData.company) {
                    setShopName(sellerData.company.name);
                }
            } catch (error) {
                console.error("Error fetching shop name:", error);
                setShopName("Sklep"); // Default to "Sklep" if there's an error
            }
        };

        fetchShopName();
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
