import { motion } from "framer-motion";
import { Link } from "react-scroll";
import styles from "./Hero.module.css";

const Hero = () => {
    return (
        <section id="home" className={styles.heroSection}>
            <div className={styles.overlay}></div>
            <motion.div
                className={styles.heroContent}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                <motion.h1
                    className={styles.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, delay: 0.2 }}
                >
                    La Saveur <span className={styles.goldText}>Tunisienne</span>
                </motion.h1>

                <motion.p
                    className={styles.slogan}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    "L'authenticité tunisienne dans chaque plat"
                </motion.p>

                <motion.div
                    className={styles.btnGroup}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                >
                    <Link to="menu" smooth={true} duration={500} offset={-70}>
                        <button className="btn btn-primary">View Menu</button>
                    </Link>
                    <Link to="reservation" smooth={true} duration={500} offset={-70}>
                        <button className="btn btn-outline">Book a Table</button>
                    </Link>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
