import React, { useState, useEffect, useRef } from "react";
import ProductCard from "@/Components/ProductCard";
import { getCookie, setCookie } from "../../../resources/js/cookieUtils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Loading from "@/Components/Loading";
import "../../css/RecentlyViewed.css";

export default function RecentlyViewed({ auth }) {
    const [recentProducts, setRecentProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const recentlyViewedRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    const fetchProductById = async (productId) => {
        try {
            const response = await fetch(`/api/products/${productId}`);
            if (!response.ok) {
                throw new Error(`Błąd pobierania produktu o ID: ${productId}`);
            }
            return await response.json();
        } catch (error) {
            throw new Error("Błąd podczas ładowania produktu.");
        }
    };

    const fetchRecentlyViewedProducts = async () => {
        setLoading(true);
        try {
            const viewedProductIds = JSON.parse(
                getCookie("viewed_products") || "[]"
            );

            if (viewedProductIds.length === 0) {
                setLoading(false);
                return;
            }

            const productPromises = viewedProductIds.map((id) =>
                fetchProductById(id)
            );
            const products = await Promise.all(productPromises);

            const validProducts = [];
            const validProductIds = [];

            products.forEach((result, index) => {
                if (result.status === "fulfilled") {
                    validProducts.push(result.value);
                    validProductIds.push(viewedProductIds[index]);
                } else {
                    console.warn(result.reason);
                }
            });

            setRecentProducts(products);

            setCookie("viewed_products", JSON.stringify(validProductIds));
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecentlyViewedProducts();
    }, []);

    const scrollLeft = () => {
        const container = recentlyViewedRef.current;
        const productWidth =
            container.querySelector(".product-card").offsetWidth;
        const visibleProductsCount = Math.floor(
            container.offsetWidth / productWidth
        );
        container.scrollBy({
            left: -(visibleProductsCount * productWidth),
            behavior: "smooth",
        });
    };

    const scrollRight = () => {
        const container = recentlyViewedRef.current;
        const productWidth =
            container.querySelector(".product-card").offsetWidth;
        const visibleProductsCount = Math.floor(
            container.offsetWidth / productWidth
        );
        container.scrollBy({
            left: visibleProductsCount * productWidth,
            behavior: "smooth",
        });
    };

    if (error) {
        return <p>{error}</p>;
    }

    if (loading) {
        return (
            <div className="recently-viewed-container">
                <h1>Ostatnio przeglądane</h1>
                <Loading />
            </div>
        );
    }

    return (
        <>
            {recentProducts.length > 0 ? (
                <div
                    className="recently-viewed-container"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <h1>Ostatnio przeglądane</h1>
                    <div className="recently-viewed-grid-wrapper">
                        {isHovered && recentProducts.length > 0 && (
                            <>
                                <FontAwesomeIcon
                                    icon={faArrowLeft}
                                    className="scroll-arrow left"
                                    onClick={scrollLeft}
                                />
                                <FontAwesomeIcon
                                    icon={faArrowRight}
                                    className="scroll-arrow right"
                                    onClick={scrollRight}
                                />
                            </>
                        )}
                        <div
                            className="recently-viewed-grid"
                            ref={recentlyViewedRef}
                        >
                            {recentProducts.map((product) => (
                                <ProductCard
                                    product={product}
                                    key={product.product_id}
                                    auth={auth}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                <></>
            )}
            ;
        </>
    );
}
