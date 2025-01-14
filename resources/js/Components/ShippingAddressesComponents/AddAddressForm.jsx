import React, { useState } from "react";
import axios from "axios";

export default function AddAddressForm({ onClose, userId }) {
    const [formData, setFormData] = useState({
        user_id: userId,
        name: "",
        surname: "",
        phone_number: "",
        street: "",
        house_number: "",
        apartment_number: "",
        city: "",
        zip_code: "",
        company_name: "",
        NIP: "",
    });

    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "/api/shipping_address/add",
                formData
            );

            if (response.data.success) {
                setSuccessMessage("Adres został dodany!");
                setErrorMessage("");
                onClose();
            } else {
                setErrorMessage(response.data.message);
                setSuccessMessage("");
            }
        } catch (error) {
            setErrorMessage("Wystąpił błąd przy dodawaniu adresu.");
            setSuccessMessage("");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="address-form">
            {errorMessage && <p className="error-message">{errorMessage}</p>}
            {successMessage && (
                <p className="success-message">{successMessage}</p>
            )}

            {/* Name and Surname in one row */}
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="name">Imię*:</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="surname">Nazwisko*:</label>
                    <input
                        type="text"
                        id="surname"
                        name="surname"
                        value={formData.surname}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            {/* Phone number field below Name and Surname */}
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="phone_number">Numer telefonu*:</label>
                    <input
                        type="text"
                        id="phone_number"
                        name="phone_number"
                        value={formData.phone_number}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            {/* Street, House Number, and Apartment Number in one row */}
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="street">Ulica*:</label>
                    <input
                        type="text"
                        id="street"
                        name="street"
                        value={formData.street}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="house_number">Numer domu*:</label>
                    <input
                        type="text"
                        id="house_number"
                        name="house_number"
                        value={formData.house_number}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="apartment_number">Numer mieszkania:</label>
                    <input
                        type="text"
                        id="apartment_number"
                        name="apartment_number"
                        value={formData.apartment_number}
                        onChange={handleChange}
                    />
                </div>
            </div>

            {/* Zip Code and City in one row */}
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="zip_code">Kod pocztowy*:</label>
                    <input
                        type="text"
                        id="zip_code"
                        name="zip_code"
                        value={formData.zip_code}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="city">Miasto*:</label>
                    <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            {/* Company Name and NIP in one row */}
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="company_name">Nazwa firmy:</label>
                    <input
                        type="text"
                        id="company_name"
                        name="company_name"
                        value={formData.company_name}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="NIP">NIP:</label>
                    <input
                        type="text"
                        id="NIP"
                        name="NIP"
                        value={formData.NIP}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <p>* - pola wymagane</p>

            <div className="form-actions">
                <button type="submit">Zapisz</button>
                <button type="button" onClick={onClose}>
                    Anuluj
                </button>
            </div>
        </form>
    );
}
