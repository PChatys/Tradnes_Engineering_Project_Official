import React, { useState, useEffect } from "react";
import AddressPanel from "@/Components/ShippingAddressesComponents/AddressPanel";
import Loading from "@/Components/Loading"; // Make sure Loading is imported
import axios from "axios"; // Import axios if not already imported
import "../../../../../css/AddressPanel.css";
import "../../../../../css/ShippingAddressesForm.css";

export default function RecipientCart({ userId }) {
    const [deliveryAddress, setdeliveryAddress] = useState(null); // Use only a single address state
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetchFirstAddress();
    }, []);

    const fetchFirstAddress = async () => {
        try {
            const response = await axios.get(
                `/api/shipping_address/show_by_user_id?user_id=${userId}`
            );
            if (response.data.success && response.data.data.length > 0) {
                setdeliveryAddress(response.data.data[0]); // Set only the first address
            } else {
                setdeliveryAddress(null); // No addresses available
            }
            setLoading(false);
        } catch (error) {
            console.error("Error fetching address:", error);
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
        <div className="recipient-cart">
            <h1>Dane odbiorcy przesyłki</h1>

            {loading ? (
                <Loading />
            ) : !deliveryAddress ? (
                <p>Brak zapisanego adresu dostawy.</p>
            ) : (
                <div className="shipping-address">
                    <p>
                        {deliveryAddress.name} {deliveryAddress.surname}
                    </p>
                    <p>
                        {deliveryAddress.street} {deliveryAddress.house_number},{" "}
                        {deliveryAddress.apartment_number || "—"}
                    </p>
                    <p>
                        {deliveryAddress.city}, {deliveryAddress.zip_code}
                    </p>
                    {deliveryAddress.company_name && (
                        <p>Firma: {deliveryAddress.company_name}</p>
                    )}
                    {deliveryAddress.NIP && <p>NIP: {deliveryAddress.NIP}</p>}
                </div>
            )}

            <button
                className="edit-address-button"
                onClick={handleAddAddressClick}
            >
                Zmień Adres
            </button>

            {isModalOpen && (
                <AddressPanel
                    closeModal={closeModal}
                    userId={userId}
                    loading={loading}
                />
            )}
        </div>
    );
}
