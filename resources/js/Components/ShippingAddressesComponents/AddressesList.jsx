import React from "react";
import axios from "axios";

export default function AddressesList({ addresses, loading, setAddresses }) {
    const handleDeleteAddressClick = async (addressId) => {
        const confirmed = window.confirm(
            "Czy na pewno chcesz usunąć ten adres?"
        );
        if (confirmed) {
            try {
                const response = await axios.delete(
                    `/api/shipping_address/delete`,
                    {
                        data: { shipping_address_id: addressId },
                    }
                );

                if (response.data.success) {
                    // Filter out the deleted address from the list
                    setAddresses((prevAddresses) =>
                        prevAddresses.filter(
                            (address) =>
                                address.shipping_address_id !== addressId
                        )
                    );
                } else {
                    alert(response.data.message); // Handle API error message
                }
            } catch (error) {
                alert("Wystąpił błąd przy usuwaniu adresu."); // Handle network error
            }
        }
    };

    return (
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
                        <div className="address-buttons">
                            <button
                                className="address-buttons-delete"
                                onClick={() =>
                                    handleDeleteAddressClick(
                                        address.shipping_address_id
                                    )
                                }
                            >
                                Usuń
                            </button>
                            <button
                                className="address-buttons-edit"
                                //onClick={handleEditAddressClick}
                            >
                                Edytuj
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}
