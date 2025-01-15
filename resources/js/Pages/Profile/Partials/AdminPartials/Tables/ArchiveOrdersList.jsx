import React, { useEffect, useState } from "react";
import axios from "axios";
import Loading from "@/Components/Loading";
import PaginationComponent from "@/Components/PaginationComponent";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter } from "@fortawesome/free-solid-svg-icons";

export default function ArchiveOrdersList() {
    const [orders, setOrders] = useState([]);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });
    const [sortConfig, setSortConfig] = useState({ key: "", direction: "asc" });
    const [filters, setFilters] = useState({
        email: "",
    });
    const [loading, setLoading] = useState(true);
    const [selectedOrderId, setSelectedOrderId] = useState(null);
    const [emailInputVisible, setEmailInputVisible] = useState(false);

    useEffect(() => {
        const fetchOrders = async (page = 1) => {
            try {
                const response = await axios.get(
                    `/api/archive_orders/list?page=${page}`
                );
                // Check if response data is in the expected format
                setOrders(response.data.data);
                setPagination({
                    current_page: response.data.current_page,
                    last_page: response.data.last_page,
                    total: response.data.total,
                });
            } catch (error) {
                console.error("Error fetching products:", error);
                setOrders([]); // In case of an error, set categories to an empty array
            } finally {
                setLoading(false);
            }
        };
        fetchOrders(pagination.current_page);
    }, [pagination.current_page]);

    const handlePageChange = (event, value) => {
        setPagination((prev) => ({ ...prev, current_page: value })); // Update current page
    };

    const handleSort = (key) => {
        let direction = "asc";
        if (sortConfig.key === key && sortConfig.direction === "asc") {
            direction = "desc";
        }
        setSortConfig({ key, direction });
    };

    const handleEmailFilterChange = (e) => {
        setFilters({ ...filters, email: e.target.value });
    };

    const filteredOrders = orders.filter((order) => {
        return (
            filters.email === "" ||
            (order.user.email &&
                order.user.email
                    .toLowerCase()
                    .includes(filters.email.toLowerCase()))
        );
    });

    const sortedOrders = [...filteredOrders].sort((a, b) => {
        if (sortConfig.key) {
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];
            if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
    });

    const handleEmailHeaderClick = () => {
        setEmailInputVisible(!emailInputVisible);
    };

    const handleRowClick = (orderId) => {
        setSelectedOrderId(selectedOrderId === orderId ? null : orderId); // Toggle visibility of options
    };

    const deleteOrder = async (orderId) => {
        const confirmDelete = window.confirm(
            "Czy na pewno chcesz usunąć archiwalne zamówienie?"
        );
        if (!confirmDelete) {
            return; // If user cancels, stop the deletion process
        }

        try {
            await axios.delete("api/archive_orders/delete", {
                data: { order_id: orderId },
            });
            setOrders(orders.filter((order) => order.order_id !== orderId)); // Remove user from list after successful deletion
        } catch (error) {
            console.error("Error deleting archive order:", error);
        }
    };

    if (loading) return <Loading />;

    return (
        <>
            <h2>Lista archiwalnych zamówień</h2>
            <table className="mainTable">
                <thead>
                    <tr>
                        <th>Id zamówienia archiwalnego</th>
                        <th>Id zamówienia</th>
                        <th>Id adresu</th>
                        <th>Id płatności</th>
                        <th>Cena całkowita</th>
                        <th>Status</th>
                        <th onClick={() => handleSort("archive_date")}>
                            Data archiwizacji
                            {sortConfig.key === "archive_date" &&
                                (sortConfig.direction === "asc" ? " ↑" : " ↓")}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {sortedOrders.map((order) => (
                        <React.Fragment key={order.order_archive_id}>
                            <tr
                                onClick={() =>
                                    handleRowClick(order.order_archive_id)
                                }
                                className={`user-row ${
                                    selectedOrderId === order.order_archive_id
                                        ? "expanded one"
                                        : ""
                                } `}
                            >
                                <td>{order.order_archive_id}</td>
                                <td>{order.order_id}</td>
                                <td>{order.address_id}</td>
                                <td>{order.payment_id}</td>
                                <td>{order.total}</td>
                                <td>{order.status}</td>
                                <td>{order.archive_date}</td>
                            </tr>
                            {selectedOrderId === order.order_archive_id && (
                                <tr>
                                    <td colSpan="7">
                                        <button
                                            className="del-button"
                                            onClick={() =>
                                                deleteOrder(order.order_id)
                                            }
                                        >
                                            Usuń
                                        </button>
                                    </td>
                                </tr>
                            )}
                        </React.Fragment>
                    ))}
                </tbody>
            </table>
            {pagination.total > 0 && (
                <PaginationComponent
                    currentPage={pagination.current_page}
                    totalPages={pagination.last_page}
                    handlePageChange={handlePageChange}
                />
            )}
        </>
    );
}
