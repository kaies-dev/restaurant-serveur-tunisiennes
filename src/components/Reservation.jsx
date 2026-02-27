import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./Reservation.module.css";

const Reservation = () => {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        date: "",
        time: "",
        guests: "2",
    });
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.phone || !formData.date || !formData.time) {
            setError(true);
            return;
        }
        setError(false);
        setSubmitted(true);
        // Process form data here (e.g. backend API call)
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: "", phone: "", date: "", time: "", guests: "2" });
        }, 4000);
    };

    return (
        <section id="reservation" className={styles.reservationSection}>
            <div className={styles.container}>
                <motion.div
                    className={styles.formContainer}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <div className={styles.header}>
                        <h4 className={styles.subtitle}>Book a Table</h4>
                        <h2 className={styles.title}>Make a Reservation</h2>
                    </div>

                    {submitted ? (
                        <motion.div
                            className={styles.successMessage}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <h3>Reservation Successful!</h3>
                            <p>We'll contact you soon to confirm.</p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className={styles.form}>
                            {error && <p className={styles.errorMessage}>Please fill all required fields.</p>}

                            <div className={styles.inputGroup}>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your Name *"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>

                            <div className={styles.inputGroup}>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone Number *"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>

                            <div className={styles.row}>
                                <div className={styles.inputGroup}>
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        className={styles.input}
                                        required
                                    />
                                </div>
                                <div className={styles.inputGroup}>
                                    <input
                                        type="time"
                                        name="time"
                                        value={formData.time}
                                        onChange={handleChange}
                                        className={styles.input}
                                        required
                                    />
                                </div>
                            </div>

                            <div className={styles.inputGroup}>
                                <select
                                    name="guests"
                                    value={formData.guests}
                                    onChange={handleChange}
                                    className={styles.select}
                                >
                                    <option value="1">1 Person</option>
                                    <option value="2">2 Persons</option>
                                    <option value="3">3 Persons</option>
                                    <option value="4">4 Persons</option>
                                    <option value="5">5 Persons</option>
                                    <option value="6+">6+ Persons</option>
                                </select>
                            </div>

                            <button type="submit" className={`${styles.submitBtn} btn btn-primary`}>
                                Book Now
                            </button>
                        </form>
                    )}
                </motion.div>

                <motion.div
                    className={styles.imageContainer}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <img
                        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800&h=1000"
                        alt="Restaurant table reserved"
                        className={styles.resImage}
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default Reservation;
