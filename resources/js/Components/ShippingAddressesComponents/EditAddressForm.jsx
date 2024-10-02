import React, { useState } from "react";
import axios from "axios";

export default function EditAddressForm({
    closeModal,
    address,
    fetchAddresses,
}) {
    const [formData, setFormData] = useState({
        name: address.name,
        surname: address.surname,
        street: address.street,
        house_number: address.house_number,
        apartment_number: address.apartment_number || "",
        city: address.city,
        zip_code: address.zip_code,
        company_name: address.company_name || "",
        NIP: address.NIP || "",
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`/api/shipping_address/update`, {
                ...formData,
                id: address.shipping_address_id,
            });
            fetchAddresses(); // Refresh the address list
            closeModal(); // Close the modal after submission
        } catch (error) {
            console.error("Error updating address:", error);
        }
    };

    return (
        <div className="address-panel-overlay">
            <div className="address-panel-modal">
                <h2>Edytuj Adres</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                    />
                    {/* Add other input fields similarly */}
                    <button type="submit">Zapisz</button>
                    <button type="button" onClick={closeModal}>
                        Anuluj
                    </button>
                </form>
            </div>
        </div>
    );
}
