import React, { useState, useEffect } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPen } from "@fortawesome/free-solid-svg-icons";
import "../../css/ShippingAddressesForm.css";
import AddAddressForm from "./AddAddressForm"; // Import the modal component

export default function ShippingAddressesForm({ userId }) {
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false); // State to track modal visibility

    useEffect(() => {
        fetchAddresses();
    }, []);

    const fetchAddresses = async () => {
        try {
            const response = await axios.get(
                `/api/shipping_address/show_by_user_id?user_id=${userId}`
            );
            if (response.data.success) {
                setAddresses(response.data.data);
            } else {
                setAddresses([]);
            }
            setLoading(false);
        } catch (error) {
            console.error("Error fetching addresses:", error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`/api/shipping_address/delete`, {
                data: { shipping_address_id: id },
            });
            fetchAddresses(); // Refresh the list after deletion
        } catch (error) {
            console.error("Error deleting address:", error);
        }
    };

    const handleAddAddressClick = () => {
        setIsModalOpen(true); // Show the modal when "Add New Address" is clicked
    };

    const closeModal = () => {
        setIsModalOpen(false); // Close the modal when done
    };

    return (
        <div className="addresses-container">
            <h2 className="addresses-title">Adresy wysyłki</h2>
            <div className="addresses-list">
                {loading ? (
                    <p>Ładowanie adresów...</p>
                ) : addresses.length === 0 ? (
                    <p>Brak adresów dostawy</p>
                ) : (
                    addresses.map((address) => (
                        <div
                            key={address.shipping_address_id}
                            className="address-card"
                        >
                            <div className="address-info">
                                <p>
                                    {address.name} {address.surname}
                                </p>
                                <p>
                                    {address.street} {address.house_number},{" "}
                                    {address.apartment_number || "—"}
                                </p>
                                <p>
                                    {address.city}, {address.zip_code}
                                </p>
                                {address.company_name && (
                                    <p>Firma: {address.company_name}</p>
                                )}
                                {address.NIP && <p>NIP: {address.NIP}</p>}
                            </div>
                            <div className="address-actions">
                                <button className="edit-button">
                                    <FontAwesomeIcon icon={faPen} /> Edytuj
                                </button>
                                <button
                                    className="delete-button"
                                    onClick={() =>
                                        handleDelete(
                                            address.shipping_address_id
                                        )
                                    }
                                >
                                    <FontAwesomeIcon icon={faTrash} /> Usuń
                                </button>
                            </div>
                        </div>
                    ))
                )}
                {addresses.length < 3 && (
                    <div className="add-address-card">
                        <button
                            className="add-address-button"
                            onClick={handleAddAddressClick}
                        >
                            Dodaj nowy adres
                        </button>
                    </div>
                )}
            </div>

            {/* Render the modal when the state is true */}
            {isModalOpen && (
                <AddAddressForm
                    closeModal={closeModal}
                    userId={userId}
                    fetchAddresses={fetchAddresses}
                />
            )}
        </div>
    );
}
