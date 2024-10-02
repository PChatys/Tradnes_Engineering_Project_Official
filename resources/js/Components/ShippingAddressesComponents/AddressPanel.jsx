import React, { useState } from "react";
import AddressesList from "./AddressesList";
import AddAddressForm from "./AddAddressForm";
import "../../../css/AddressPanel.css";

export default function AddressPanel({
    closeModal,
    userId,
    fetchAddresses,
    addresses,
    loading,
}) {
    const [showForm, setShowForm] = useState(false); // State to toggle form

    const handleAddAddressClick = () => {
        setShowForm(true); // Show form when button is clicked
    };

    const handleFormClose = () => {
        setShowForm(false); // Close form and return to addresses list
    };

    return (
        <div className="address-panel-overlay">
            <div className="address-panel-modal">
                <h2 className="addresses-title">Adresy wysyłki</h2>
                {showForm ? (
                    <AddAddressForm userId={userId} onClose={handleFormClose} />
                ) : (
                    <AddressesList addresses={addresses} loading={loading} />
                )}
                {!showForm && (
                    <button
                        className="address-buttons-add"
                        onClick={handleAddAddressClick}
                    >
                        Dodaj Adres
                    </button>
                )}
            </div>
        </div>
    );
}
