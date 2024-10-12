import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "@inertiajs/react";
import PaginationComponent from "@/Components/PaginationComponent";
import Loading from "@/Components/Loading";
import EditProduct from "@/Pages/Profile/Partials/MyShopPartials/EditProduct"; // Import EditProduct modal

const ProductsList = ({ sellerId, refreshProducts }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false); // Manage Edit modal
    const [selectedProduct, setSelectedProduct] = useState(null); // Track the selected product for editing

    useEffect(() => {
        const fetchProducts = async (page = 1) => {
            setLoading(true);
            try {
                const response = await axios.get(
                    `/api/products/list_seller/${sellerId}?page=${page}`
                );
                setProducts(response.data.data);
                setTotalPages(response.data.last_page);
                setCurrentPage(response.data.current_page);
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
    }, [sellerId, currentPage, refreshProducts]); // Add refreshProducts to the dependency array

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

    const openEditModal = (product) => {
        setSelectedProduct(product); // Set the selected product for editing
        setIsEditModalOpen(true); // Open the Edit modal
    };

    const closeEditModal = () => {
        setIsEditModalOpen(false); // Close the Edit modal
        setSelectedProduct(null); // Clear selected product
    };

    const formatProductNameToSlug = (name) => {
        return name
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w-]+/g, "");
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
            {products.length > 0 ? (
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
                            <tr key={product.product_id} className="table-row">
                                <td className="table-cell table-cell-link">
                                    <Link
                                        href={`/produkt/${
                                            product.product_id
                                        }/${formatProductNameToSlug(
                                            product.name
                                        )}`}
                                    >
                                        {product.name}
                                    </Link>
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
                                        onClick={() => openEditModal(product)}
                                    >
                                        Edytuj
                                    </button>
                                    <button
                                        className="action-button"
                                        onClick={() =>
                                            deleteProduct(product.product_id)
                                        }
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

            {/* Show EditProduct modal */}
            {isEditModalOpen && (
                <EditProduct
                    sellerId={sellerId}
                    product={selectedProduct}
                    onClose={closeEditModal}
                    onProductUpdated={() => {
                        closeEditModal();
                        setRefreshProducts((prev) => !prev); // Refresh product list after editing
                    }}
                />
            )}
        </div>
    );
};

export default ProductsList;
