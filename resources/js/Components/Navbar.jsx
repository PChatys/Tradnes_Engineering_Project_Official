import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faHome,
    faBoxOpen,
    faShoppingCart,
    faUser,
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

    return (
        <>
            <nav className="navbar">
                <div className="flex items-center">
                    <Link href="/">
                        <ApplicationLogo className="block h-9 w-auto fill-current text-gray-800" />
                    </Link>
                    <div className="logo ms-2">TradeNest</div>
                </div>

                <div className="nav-links flex items-center">
                    <button className="nav-button">
                        <Link href="/">
                            <FontAwesomeIcon icon={faHome} /> Home
                        </Link>
                    </button>
                    <button className="nav-button">
                        <Link href="/products">
                            <FontAwesomeIcon icon={faBoxOpen} /> Produkty
                        </Link>
                    </button>
                    <button className="nav-button" onClick={handleCartClick}>
                        <FontAwesomeIcon icon={faShoppingCart} /> Koszyk
                    </button>
                    {!user && (
                        <>
                            <button className="nav-button">
                                <Link href={route("login")}>Zaloguj</Link>
                            </button>
                            <button className="nav-button">
                                <Link href={route("register")}>
                                    Zarejestruj
                                </Link>
                            </button>
                        </>
                    )}

                    {user && (
                        <div className="ms-3 relative">
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <span className="inline-flex rounded-md">
                                        <button
                                            type="button"
                                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-500 bg-white hover:text-gray-700 focus:outline-none transition ease-in-out duration-150"
                                        >
                                            <FontAwesomeIcon icon={faUser} />{" "}
                                            {user.email}
                                            <svg
                                                className="ms-2 -me-0.5 h-4 w-4"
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
                                    </span>
                                </Dropdown.Trigger>

                                <Dropdown.Content>
                                    <Dropdown.Link href={route("profile.edit")}>
                                        Profil
                                    </Dropdown.Link>

                                    {/* Conditionally display the "Mój sklep" link if user type is 2 */}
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
            </nav>
        </>
    );
}
