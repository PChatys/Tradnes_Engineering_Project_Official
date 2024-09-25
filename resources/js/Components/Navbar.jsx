import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faHome,
    faBoxOpen,
    faShoppingCart,
    faUser,
    faBars,
    faTimes,
} from "@fortawesome/free-solid-svg-icons";
import Dropdown from "@/Components/Dropdown";
import { Link, usePage } from "@inertiajs/react";
import ApplicationLogo from "@/Components/ApplicationLogo";
import "../../css/Navbar.css";

export default function Navbar({ user }) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    // Handle cart button click
    const handleCartClick = () => {
        if (!user) {
            // Redirect to login page if the user is not logged in
            window.location.href = route("login");
        } else {
            // Redirect to cart page if the user is logged in
            window.location.href = route("cart");
        }
    };

    // Toggle mobile menu
    const toggleMobileMenu = () => {
        setShowingNavigationDropdown(!showingNavigationDropdown);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="flex items-center">
                    <Link href="/">
                        <ApplicationLogo className="logo" />
                    </Link>
                    <div className="logo-text">TradeNest</div>
                </div>

                <div className="nav-links">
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

                    <div
                        className={`nav-links-container ${
                            showingNavigationDropdown ? "active" : ""
                        }`}
                    >
                        <Link className="nav-button" href="/">
                            <FontAwesomeIcon icon={faHome} /> Home
                        </Link>
                        <Link className="nav-button" href="/products">
                            <FontAwesomeIcon icon={faBoxOpen} /> Produkty
                        </Link>
                        <button
                            className="nav-button"
                            onClick={handleCartClick}
                        >
                            <FontAwesomeIcon icon={faShoppingCart} /> Koszyk
                        </button>
                        {!user && (
                            <>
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
                            </>
                        )}

                        {user && (
                            <div className="user-dropdown">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <button className="nav-button user-button">
                                            <FontAwesomeIcon icon={faUser} />{" "}
                                            {user.email}
                                            <svg
                                                className="dropdown-arrow"
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        </button>
                                    </Dropdown.Trigger>
                                    <Dropdown.Content>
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
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
