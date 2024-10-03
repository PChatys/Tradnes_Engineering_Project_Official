import React, { useState } from "react";
import AddressesList from "./AddressesList";
import AddAddressForm from "./AddAddressForm";
import EditAddressForm from "./EditAddressForm"; // Import the new component
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"; // Import FontAwesomeIcon
import { faTimes } from "@fortawesome/free-solid-svg-icons"; // Import the "times" (X) icon
import "../../../css/AddressPanel.css";

export default function AddressPanel({
    closeModal,
    userId,
    fetchAddresses,
    addresses,
    loading,
}) {
    const [showForm, setShowForm] = useState(false); // State to toggle between forms and list
    const [editingAddress, setEditingAddress] = useState(null); // State to track editing address

    const handleAddAddressClick = () => {
        setEditingAddress(null); // Reset editing state if adding a new address
        setShowForm(true); // Show form when button is clicked
    };

    const handleFormClose = () => {
        setShowForm(false); // Close form and return to addresses list
    };

    const handleEditAddressClick = (address) => {
        setEditingAddress(address); // Set the address to be edited
        setShowForm(true); // Show edit form
    };

    // Function to handle clicks outside the modal to close it
    const handleOverlayClick = (e) => {
        // If the click is on the overlay (outside the modal content), close the modal
        if (e.target.classList.contains("address-panel-overlay")) {
            closeModal();
        }
    };

    return (
        <div className="address-panel-overlay" onClick={handleOverlayClick}>
            <div className="address-panel-modal">
                <button className="close-modal-button" onClick={closeModal}>
                    <FontAwesomeIcon icon={faTimes} />
                </button>

                <h2 className="addresses-title">Adresy wysyłki</h2>
                {showForm ? (
                    editingAddress ? (
                        <EditAddressForm
                            address={editingAddress}
                            onClose={handleFormClose}
                            setAddresses={fetchAddresses} // Pass the fetch function to update the list
                        />
                    ) : (
                        <AddAddressForm
                            userId={userId}
                            onClose={handleFormClose}
                            setAddresses={fetchAddresses} // Update addresses on success
                        />
                    )
                ) : (
                    <AddressesList
                        addresses={addresses}
                        loading={loading}
                        setAddresses={fetchAddresses} // Pass the fetch function to update the list
                        onEditAddress={handleEditAddressClick} // Handle the edit click
                    />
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
