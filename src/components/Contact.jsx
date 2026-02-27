import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import styles from "./Contact.module.css";

const Contact = () => {
    return (
        <section id="contact" className={styles.contactSection}>
            <div className={styles.container}>
                <motion.div
                    className={styles.infoCol}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h4 className={styles.subtitle}>Get in Touch</h4>
                    <h2 className={styles.title}>Contact Us</h2>
                    <p className={styles.desc}>
                        We'd love to hear from you. For larger bookings, private events, or any culinary inquiries, please contact our team.
                    </p>

                    <div className={styles.infoItem}>
                        <div className={styles.iconBox}>
                            <FaMapMarkerAlt />
                        </div>
                        <div className={styles.detail}>
                            <h4>Address</h4>
                            <p>Sidi Henri, Tunisia</p>
                        </div>
                    </div>

                    <div className={styles.infoItem}>
                        <div className={styles.iconBox}>
                            <FaPhoneAlt />
                        </div>
                        <div className={styles.detail}>
                            <h4>Phone</h4>
                            <p>+216 71 123 456</p>
                        </div>
                    </div>

                    <div className={styles.infoItem}>
                        <div className={styles.iconBox}>
                            <FaEnvelope />
                        </div>
                        <div className={styles.detail}>
                            <h4>Email</h4>
                            <p>contact@lasaveurtunisienne.com</p>
                        </div>
                    </div>

                    <div className={styles.socials}>
                        <a href="#" className={styles.socialIcon}><FaFacebookF /></a>
                        <a href="#" className={styles.socialIcon}><FaInstagram /></a>
                        <a href="#" className={styles.socialIcon}><FaTwitter /></a>
                    </div>
                </motion.div>

                <motion.div
                    className={styles.mapCol}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102146.40245051413!2d10.155799999999998!3d36.8064948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd337f5e7ef543%3A0xd671924e714a0275!2sTunis%2C%20Tunisia!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className={styles.map}
                        title="Google Maps Location"
                    ></iframe>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
