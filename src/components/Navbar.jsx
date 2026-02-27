import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";
import styles from "./Navbar.module.css";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Toggle mobile menu
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    // Close mobile menu on click
    const closeMenu = () => {
        setIsOpen(false);
    };

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { id: "home", label: "Home" },
        { id: "about", label: "About" },
        { id: "menu", label: "Menu" },
        { id: "gallery", label: "Gallery" },
        { id: "reservation", label: "Reservation" },
        { id: "contact", label: "Contact" },
    ];

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
            <div className={styles.navContainer}>
                {/* Logo */}
                <Link
                    to="home"
                    smooth={true}
                    duration={500}
                    className={styles.logo}
                    onClick={closeMenu}
                >
                    La Saveur <span>Tunisienne</span>
                </Link>

                {/* Hamburger Icon */}
                <div className={styles.menuIcon} onClick={toggleMenu}>
                    {isOpen ? <FaTimes /> : <FaBars />}
                </div>

                {/* Nav Links */}
                <ul className={`${styles.navMenu} ${isOpen ? styles.active : ""}`}>
                    {navLinks.map((link) => (
                        <li key={link.id} className={styles.navItem}>
                            <Link
                                to={link.id}
                                smooth={true}
                                duration={500}
                                offset={-70}
                                className={styles.navLinks}
                                onClick={closeMenu}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                    <li className={styles.navItem}>
                        <Link
                            to="reservation"
                            smooth={true}
                            duration={500}
                            offset={-70}
                            onClick={closeMenu}
                        >
                            <button className={`${styles.navBtn} btn btn-primary`}>Book Now</button>
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
