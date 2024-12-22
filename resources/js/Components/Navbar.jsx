import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faMessage,
    faHeart,
    faShoppingCart,
    faUser,
    faBars,
    faTimes,
} from "@fortawesome/free-solid-svg-icons";
import Dropdown from "@/Components/Dropdown";
import { Link } from "@inertiajs/react";
import ApplicationLogo from "@/Components/ApplicationLogo";
import axios from "axios"; // Import axios for API calls
import "../../css/Navbar.css";

export default function Navbar({ user }) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [cartCount, setCartCount] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const [isAtTop, setIsAtTop] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const fetchCartCount = async () => {
            if (user) {
                try {
                    const response = await axios.get(
                        `/api/basket/count/${user.id}`
                    );
                    setCartCount(response.data.count);
                } catch (error) {
                    console.error("Error fetching cart count:", error);
                }
            }
        };
        fetchCartCount();
    }, [user]);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY === 0) {
                setIsAtTop(true);
                setIsVisible(true);
                document.body.classList.add("scrolled-to-top");
            } else {
                setIsAtTop(false);
                document.body.classList.remove("scrolled-to-top");

                if (currentScrollY > lastScrollY && currentScrollY > 50) {
                    setIsVisible(false);
                } else {
                    setIsVisible(true);
                }
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [lastScrollY]);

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

    const handleMessagesClick = () => {
        if (!user) {
            // Redirect to login page if the user is not logged in
            window.location.href = route("login");
        } else {
            // Redirect to cart page if the user is logged in
            window.location.href = route("profile.messages");
        }
    };

    const handleFavoritesClick = () => {
        if (!user) {
            // Redirect to login page if the user is not logged in
            window.location.href = route("login");
        } else {
            // Redirect to cart page if the user is logged in
            window.location.href = route("profile.favorites");
        }
    };

    // Toggle mobile menu
    const toggleMobileMenu = () => {
        setShowingNavigationDropdown(!showingNavigationDropdown);
    };

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    return (
        <nav
            className={`navbar ${
                isAtTop ? "static-navbar" : isVisible ? "visible" : "hidden"
            }`}
        >
            <div className="navbar-container">
                <div className="flex items-center">
                    {!user ? (
                        <Link href="/">
                            <ApplicationLogo />
                        </Link>
                    ) : (
                        <Link
                            href={user.type === 2 ? route("shop.index") : "/"}
                        >
                            <ApplicationLogo />
                        </Link>
                    )}
                </div>
                {!user ? (
                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Szukaj..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            className="search-input"
                        />
                    </div>
                ) : (
                    user.type !== 2 && (
                        <div className="search-container">
                            <input
                                type="text"
                                placeholder="Szukaj..."
                                value={searchTerm}
                                onChange={handleSearchChange}
                                className="search-input"
                            />
                        </div>
                    )
                )}

                {/* Search input */}

                <div className="nav-links">
                    {!user ? (
                        <>
                            <button
                                className="nav-button"
                                onClick={handleFavoritesClick}
                            >
                                <FontAwesomeIcon icon={faHeart} />
                            </button>
                            <button
                                className="nav-button"
                                onClick={handleMessagesClick}
                            >
                                <FontAwesomeIcon icon={faMessage} />
                            </button>
                        </>
                    ) : (
                        user.type !== 2 && (
                            <>
                                <button
                                    className="nav-button"
                                    onClick={handleFavoritesClick}
                                >
                                    <FontAwesomeIcon icon={faHeart} />
                                </button>
                                <button
                                    className="nav-button"
                                    onClick={handleMessagesClick}
                                >
                                    <FontAwesomeIcon icon={faMessage} />
                                </button>
                            </>
                        )
                    )}

                    {!user ? (
                        <button
                            className="nav-button cart-button"
                            onClick={handleCartClick}
                        >
                            <FontAwesomeIcon icon={faShoppingCart} />
                            {user && cartCount > 0 && (
                                <span className="cart-count">{cartCount}</span> // Display cart count
                            )}
                        </button>
                    ) : (
                        user.type !== 2 && (
                            <button
                                className="nav-button cart-button"
                                onClick={handleCartClick}
                            >
                                <FontAwesomeIcon icon={faShoppingCart} />
                                {user && cartCount > 0 && (
                                    <span className="cart-count">
                                        {cartCount}
                                    </span> // Display cart count
                                )}
                            </button>
                        )
                    )}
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

            {/* Mobile view search input */}
            <div className="mobile-search-container">
                <input
                    type="text"
                    placeholder="Szukaj..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="search-input"
                />
            </div>
        </nav>
    );
}
