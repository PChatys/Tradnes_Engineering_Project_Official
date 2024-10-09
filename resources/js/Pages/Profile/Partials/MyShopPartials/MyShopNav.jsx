import React, { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import ApplicationLogo from "@/Components/ApplicationLogo";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faHome,
    faBoxOpen,
    faUser,
    faBars,
    faTimes,
} from "@fortawesome/free-solid-svg-icons";
import Dropdown from "@/Components/Dropdown";
import axios from "axios"; // Make sure to import axios

export default function MyShopNav({ user }) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);
    const [shopName, setShopName] = useState(""); // Default name

    // Toggle mobile menu
    const toggleMobileMenu = () => {
        setShowingNavigationDropdown(!showingNavigationDropdown);
    };

    // Fetch store name on component mount
    useEffect(() => {
        if (user) {
            const fetchShopName = async () => {
                try {
                    const response = await axios.get(
                        `/api/sellers/show?user_id=${user.id}`
                    );
                    if (response.data.success && response.data.seller) {
                        setShopName(response.data.seller.company.name); // Assuming the company name is the store name
                    }
                } catch (error) {
                    console.error("Failed to fetch shop name:", error);
                }
            };

            fetchShopName();
        }
    }, [user]);

    return (
        <div className="myShop-nav">
            <div className="myShop-nav-content">
                <div className="content-item">
                    <Link href="/">
                        <ApplicationLogo />
                    </Link>
                    <div className="shop-name">{shopName}</div>{" "}
                    {/* Updated shop name */}
                </div>

                <div className="nav-links">
                    <Link className="nav-button" href="/">
                        <FontAwesomeIcon icon={faHome} />
                    </Link>
                    <Link className="nav-button" href="/products">
                        <FontAwesomeIcon icon={faBoxOpen} />
                    </Link>

                    {!user ? (
                        <button
                            className="mobile-menu-button"
                            onClick={toggleMobileMenu}
                        >
                            {showingNavigationDropdown ? (
                                <FontAwesomeIcon icon={faTimes} />
                            ) : (
                                <FontAwesomeIcon icon={faBars} />
                            )}
                        </button>
                    ) : (
                        <div className="user-dropdown-mobile">
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <button className="nav-button user-button dropdown-trigger">
                                        <FontAwesomeIcon icon={faUser} />
                                    </button>
                                </Dropdown.Trigger>
                                <Dropdown.Content className="dropdown-content">
                                    {user.email}
                                    <Dropdown.Link href={route("profile.edit")}>
                                        Profil
                                    </Dropdown.Link>
                                    {user.type === 2 && (
                                        <Dropdown.Link
                                            href={route("shop.index")}
                                        >
                                            Mój sklep
                                        </Dropdown.Link>
                                    )}
                                    <Dropdown.Link
                                        href={route("logout")}
                                        method="post"
                                        as="button"
                                    >
                                        Wyloguj
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>
                    )}

                    <div
                        className={`nav-links-container ${
                            showingNavigationDropdown ? "active" : ""
                        }`}
                    >
                        {user ? (
                            <div className="user-dropdown">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <button className="nav-button user-button dropdown-trigger">
                                            <FontAwesomeIcon icon={faUser} />{" "}
                                            {user.email}
                                        </button>
                                    </Dropdown.Trigger>
                                    <Dropdown.Content className="dropdown-content">
                                        <Dropdown.Link
                                            href={route("profile.edit")}
                                        >
                                            Profil
                                        </Dropdown.Link>
                                        {user.type === 2 && (
                                            <Dropdown.Link
                                                href={route("shop.index")}
                                            >
                                                Mój sklep
                                            </Dropdown.Link>
                                        )}
                                        <Dropdown.Link
                                            href={route("logout")}
                                            method="post"
                                            as="button"
                                        >
                                            Wyloguj
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        ) : (
                            <div className="auth-buttons">
                                <Link
                                    className="nav-button"
                                    href={route("login")}
                                >
                                    Zaloguj
                                </Link>
                                <Link
                                    className="nav-button"
                                    href={route("register")}
                                >
                                    Zarejestruj
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
