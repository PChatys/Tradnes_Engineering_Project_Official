import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "@inertiajs/react";
import PaginationComponent from "@/Components/PaginationComponent";
import Loading from "@/Components/Loading";

const ProductsList = ({ sellerId, refreshProducts }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        const fetchProducts = async (page = 1) => {
            setLoading(true);
            try {
                const response = await axios.get(
                    `/api/products/list_seller/${sellerId}?page=${page}`
                );
                console.log(response.data); // Inspect response structure
                setProducts(response.data.data || []); // Fallback to an empty array
                setTotalPages(response.data.last_page || 1); // Ensure totalPages has a value
                setCurrentPage(response.data.current_page || 1); // Ensure currentPage has a value
            } catch (error) {
                console.error("Failed to fetch products:", error);
                setError("Błąd podczas pobierania produktów.");
            } finally {
                setLoading(false);
            }
        };

        if (sellerId) {
            fetchProducts(currentPage);
        }
    }, [sellerId, currentPage, refreshProducts]);

    const handlePageChange = (event, pageNumber) => {
        setCurrentPage(pageNumber); // Update the current page state
    };

    const deleteProduct = async (productId) => {
        const confirmDelete = window.confirm(
            "Czy na pewno chcesz usunąć ten produkt?"
        );
        if (!confirmDelete) return;

        try {
            await axios.delete(`/api/products/delete/${productId}`);
            // After deletion, fetch the products again to refresh the list
            setProducts((prevProducts) =>
                prevProducts.filter(
                    (product) => product.product_id !== productId
                )
            );
        } catch (error) {
            console.error("Failed to delete product:", error);
            setError("Błąd podczas usuwania produktu.");
        }
    };

    const formatProductNameToSlug = (name) => {
        return name
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w-]+/g, "");
    };

    const navigateToEditProduct = (product) => {
        window.location.href = `/sklep/produkty/edytuj/${
            product.product_id
        }/${formatProductNameToSlug(product.name)}`;
    };

    if (loading) {
        return <Loading />;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="products-list">
            <h1>Moje produkty</h1>
            {Array.isArray(products) && products.length > 0 ? (
                <table className="products-table">
                    <thead>
                        <tr className="table-header">
                            <th className="table-header-item">
                                Nazwa Produktu
                            </th>
                            <th className="table-header-item">Cena</th>
                            <th className="table-header-item">Ilość</th>
                            <th className="table-header-item">Stan</th>
                            <th className="table-header-item">Akcje</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr
                                key={product.product_id}
                                className="table-row"
                                onClick={() => navigateToEditProduct(product)}
                                style={{ cursor: "pointer" }}
                                title="Edytuj produkt"
                            >
                                <td className="table-cell table-cell-link">
                                    {product.name}
                                </td>
                                <td className="table-cell">
                                    {product.price} zł
                                </td>
                                <td className="table-cell">
                                    {product.quantity}
                                </td>
                                <td className="table-cell">
                                    {product.condition}
                                </td>
                                <td className="table-cell action-buttons-cell">
                                    <button
                                        className="action-button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            deleteProduct(product.product_id);
                                        }}
                                    >
                                        Usuń
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>Brak produktów do wyświetlenia.</p>
            )}

            {/* Use the PaginationComponent here */}
            <PaginationComponent
                currentPage={currentPage}
                totalPages={totalPages}
                handlePageChange={handlePageChange}
            />
        </div>
    );
};

export default ProductsList;
