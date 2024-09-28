import React, { useState } from "react";
import axios from "axios";
import "../../css/ShippingAddressesForm.css";

export default function AddAddressForm({ closeModal, userId, fetchAddresses }) {
    const [formData, setFormData] = useState({
        name: "",
        surname: "",
        street: "",
        house_number: "",
        apartment_number: "",
        city: "",
        zip_code: "",
        company_name: "",
        NIP: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`/api/shipping_address/add`, {
                ...formData,
                user_id: userId,
            });
            fetchAddresses(); // Refresh addresses after adding
            closeModal(); // Close the modal
        } catch (error) {
            console.error("Error adding address:", error);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>Dodaj nowy adres</h3>
                <form onSubmit={handleSubmit} className="add-address-form">
                    <input
                        type="text"
                        name="name"
                        placeholder="Imię"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="surname"
                        placeholder="Nazwisko"
                        value={formData.surname}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="street"
                        placeholder="Ulica"
                        value={formData.street}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="house_number"
                        placeholder="Numer domu"
                        value={formData.house_number}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="apartment_number"
                        placeholder="Numer mieszkania"
                        value={formData.apartment_number}
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        name="city"
                        placeholder="Miasto"
                        value={formData.city}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="zip_code"
                        placeholder="Kod pocztowy"
                        value={formData.zip_code}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="company_name"
                        placeholder="Nazwa firmy"
                        value={formData.company_name}
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        name="NIP"
                        placeholder="NIP"
                        value={formData.NIP}
                        onChange={handleChange}
                    />
                    <div className="modal-actions">
                        <button type="submit" className="submit-button">
                            Zapisz
                        </button>
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={closeModal}
                        >
                            Anuluj
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
