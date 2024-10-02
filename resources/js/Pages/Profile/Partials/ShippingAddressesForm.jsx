import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../../../css/ShippingAddressesForm.css";
import AddressPanel from "../../../Components/ShippingAddressesComponents/AddressPanel";
import AddressesList from "../../../Components/ShippingAddressesComponents/AddressesList";

export default function ShippingAddressesForm({ userId }) {
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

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

    const handleAddAddressClick = () => {
        setIsModalOpen(true); // Show the modal when button is clicked
    };

    const closeModal = () => {
        setIsModalOpen(false); // Close the modal when done
    };

    return (
        <div className="addresses-container">
            <h2 className="addresses-title">Adresy wysyłki</h2>
            <AddressesList addresses={addresses} loading={loading} />{" "}
            {addresses.length < 3 && (
                <button
                    className="edit-address-button"
                    onClick={handleAddAddressClick}
                >
                    Edytuj Adresy
                </button>
            )}
            {/* Render the modal when the state is true */}
            {isModalOpen && (
                <AddressPanel
                    closeModal={closeModal}
                    userId={userId}
                    fetchAddresses={fetchAddresses}
                    addresses={addresses}
                    loading={loading}
                />
            )}
        </div>
    );
}
