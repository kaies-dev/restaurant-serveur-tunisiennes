import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Gallery.module.css";
import { FaTimes } from "react-icons/fa";

const images = [
    "https://images.unsplash.com/photo-1544025162-811114cd6010?auto=format&fit=crop&q=80&w=800&h=600",
    "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&q=80&w=800&h=600",
    "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800&h=600",
    "https://images.unsplash.com/photo-1590846406792-0adc7f928f1d?auto=format&fit=crop&q=80&w=800&h=600",
    "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=800&h=600",
    "https://images.unsplash.com/photo-1628294896001-ec853610360a?auto=format&fit=crop&q=80&w=800&h=600",
];

const Gallery = () => {
    const [selectedImg, setSelectedImg] = useState(null);

    return (
        <section id="gallery" className={styles.gallerySection}>
            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className={styles.header}
                >
                    <h4 className={styles.subtitle}>Moments</h4>
                    <h2 className={styles.title}>Our Gallery</h2>
                </motion.div>

                <div className={styles.grid}>
                    {images.map((src, index) => (
                        <motion.div
                            key={index}
                            className={styles.imageContainer}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            onClick={() => setSelectedImg(src)}
                        >
                            <img src={src} alt="Restaurant ambiance and food" className={styles.image} />
                            <div className={styles.overlay}>
                                <span>View</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        className="lightbox-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImg(null)}
                    >
                        <motion.div
                            className={styles.lightboxContent}
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                        >
                            <button className={styles.closeBtn} onClick={() => setSelectedImg(null)}>
                                <FaTimes />
                            </button>
                            <img src={selectedImg} alt="Enlarged gallery view" className="lightbox-img" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Gallery;
