import { Link } from "react-scroll";
import styles from "./Footer.module.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaArrowUp } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className={styles.footerSection}>
            <div className={styles.container}>
                <div className={styles.col}>
                    <Link to="home" smooth={true} duration={500} className={styles.logo}>
                        La Saveur <span>Tunisienne</span>
                    </Link>
                    <p className={styles.desc}>
                        L’authenticité tunisienne dans chaque plat. Join us for a unique culinary experience that celebrates tradition, taste, and hospitality.
                    </p>
                </div>

                <div className={styles.col}>
                    <h3 className={styles.title}>Quick Links</h3>
                    <ul className={styles.links}>
                        <li><Link to="home" smooth={true} duration={500}>Home</Link></li>
                        <li><Link to="about" smooth={true} duration={500} offset={-70}>About Us</Link></li>
                        <li><Link to="menu" smooth={true} duration={500} offset={-70}>Menu</Link></li>
                        <li><Link to="gallery" smooth={true} duration={500} offset={-70}>Gallery</Link></li>
                        <li><Link to="reservation" smooth={true} duration={500} offset={-70}>Reservation</Link></li>
                    </ul>
                </div>

                <div className={styles.col}>
                    <h3 className={styles.title}>Opening Hours</h3>
                    <ul className={styles.hours}>
                        <li><span>Monday - Friday</span><span>12:00 PM - 11:00 PM</span></li>
                        <li><span>Saturday</span><span>12:00 PM - 12:00 AM</span></li>
                        <li><span>Sunday</span><span>12:00 PM - 10:00 PM</span></li>
                    </ul>
                </div>

                <div className={styles.col}>
                    <h3 className={styles.title}>Contact Info</h3>
                    <ul className={styles.contactInfo}>
                        <li><FaMapMarkerAlt className={styles.icon} /> Sidi Henri, Tunisia</li>
                        <li><FaPhoneAlt className={styles.icon} /> +216 71 123 456</li>
                        <li><FaEnvelope className={styles.icon} /> info@lasaveur.tn</li>
                    </ul>
                </div>
            </div>

            <div className={styles.bottomBar}>
                <p>&copy; {new Date().getFullYear()} La Saveur Tunisienne. All Rights Reserved.</p>
                <Link to="home" smooth={true} duration={500} className={styles.upBtn}>
                    <FaArrowUp />
                </Link>
            </div>
        </footer>
    );
};

export default Footer;
