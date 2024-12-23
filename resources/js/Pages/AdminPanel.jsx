import React, { useState } from "react";
import "../../css/AdminPanel.css";
import AdminNavbar from "./Profile/Partials/AdminPartials/AdminNavbar";
import Footer from "@/Components/Footer";
import UserList from "./Profile/Partials/AdminPartials/Tables/UserList";
import SellerList from "./Profile/Partials/AdminPartials/Tables/SellerList";
import ClientList from "./Profile/Partials/AdminPartials/Tables/ClientList";

export default function AdminPanel({ auth }) {
    const [selectedList, setSelectedList] = useState(null);

    const renderTable = () => {
        switch (selectedList) {
            case "users":
                return <UserList />;
            case "sellers":
                return <SellerList />;
            case "clients":
                return <ClientList />;
            default:
                return <p>Wybierz listę z powyższych opcji.</p>;
        }
    };

    return (
        <>
            <AdminNavbar user={auth.user} />
            <div className="admin-panel">
                <div className="list-selector">
                    <button
                        onClick={() => setSelectedList("users")}
                        className={selectedList === "users" ? "active" : ""}
                    >
                        Lista użytkowników
                    </button>
                    <button
                        onClick={() => setSelectedList("sellers")}
                        className={selectedList === "sellers" ? "active" : ""}
                    >
                        Lista sprzedawców
                    </button>
                    <button
                        onClick={() => setSelectedList("clients")}
                        className={selectedList === "clients" ? "active" : ""}
                    >
                        Lista klientów
                    </button>
                </div>

                <div className="table-container">{renderTable()}</div>
            </div>
            <Footer />
        </>
    );
}
