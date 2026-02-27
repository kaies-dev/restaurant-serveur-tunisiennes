import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuData } from "../data/menuData";
import styles from "./Menu.module.css";

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const categories = ["All", "Entrées", "Plats", "Desserts", "Boissons"];

    const filteredMenu = activeCategory === "All"
        ? menuData
        : menuData.filter(item => item.category === activeCategory);

    return (
        <section id="menu" className={styles.menuSection}>
            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className={styles.header}
                >
                    <h4 className={styles.subtitle}>Discover</h4>
                    <h2 className={styles.title}>Our Menu</h2>
                </motion.div>

                {/* Filter Buttons */}
                <div className={styles.filterGroup}>
                    {categories.map((category) => (
                        <button
                            key={category}
                            className={`${styles.filterBtn} ${activeCategory === category ? styles.active : ""}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Menu Grid */}
                <motion.div layout className={styles.menuGrid}>
                    <AnimatePresence>
                        {filteredMenu.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className={styles.menuCard}
                            >
                                <div className={styles.imageWrapper}>
                                    <img src={item.image} alt={item.name} className={styles.menuImage} />
                                    <div className={styles.priceTag}>{item.price}</div>
                                </div>
                                <div className={styles.menuInfo}>
                                    <h3 className={styles.menuName}>{item.name}</h3>
                                    <div className={styles.divider}></div>
                                    <p className={styles.menuDesc}>{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Menu;
