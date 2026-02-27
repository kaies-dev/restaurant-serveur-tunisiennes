import { motion } from "framer-motion";
import styles from "./About.module.css";

const About = () => {
    return (
        <section id="about" className={styles.aboutSection}>
            <motion.div
                className={styles.container}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, amount: 0.2 }}
            >
                <div className={styles.imageCol}>
                    <img
                        src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800&h=1000"
                        alt="Chef preparing traditional food"
                        className={styles.aboutImg}
                    />
                    <div className={styles.imgBorder}></div>
                </div>

                <div className={styles.textCol}>
                    <h4 className={styles.subtitle}>Our Story</h4>
                    <h2 className={styles.title}>Tradition <span className={styles.goldText}>&</span> Passion</h2>
                    <p className={styles.desc}>
                        At <strong>La Saveur Tunisienne</strong>, we bring the vibrant flavors of the Mediterranean directly to your table. Founded with a deep love for culinary art and heritage, our restaurant honors the rich tapestry of Tunisian cuisine.
                    </p>
                    <p className={styles.desc}>
                        Our Executive Chef, native to the historic medinas, masterfully blends generational recipes with modern gastronomic techniques. Every dish is a journey—from the aromatic spices of the souks to the sun-kissed coastlines of Carthage.
                    </p>

                    <div className={styles.stats}>
                        <div className={styles.statBox}>
                            <h3>15+</h3>
                            <span>Years Experience</span>
                        </div>
                        <div className={styles.statBox}>
                            <h3>100%</h3>
                            <span>Authentic Spices</span>
                        </div>
                        <div className={styles.statBox}>
                            <h3>50+</h3>
                            <span>Signature Dishes</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
