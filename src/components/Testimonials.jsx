import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import styles from "./Testimonials.module.css";

const testimonialsData = [
    {
        id: 1,
        name: "Amina Kacem",
        comment: "The best authentic Brik and Couscous I've had since my grandmother's cooking. The ambiance is beautifully elegant and the staff is wonderful.",
        rating: 5,
        role: "Local Food Critic"
    },
    {
        id: 2,
        name: "Jean Dupont",
        comment: "An incredible culinary journey! The Ojja Merguez was perfectly spiced and the slow-cooked lamb melted in the mouth. Highly recommended.",
        rating: 5,
        role: "Regular Customer"
    },
    {
        id: 3,
        name: "Sarah Jenkins",
        comment: "Stunning presentation and outstanding flavors. The Assidat Zgougou dessert was an absolute dream. We will definitely be coming back.",
        rating: 5,
        role: "Tourist"
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className={styles.testiSection}>
            <div className={styles.overlay}></div>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h4 className={styles.subtitle}>Reviews</h4>
                    <h2 className={styles.title}>What Our Guests Say</h2>
                </motion.div>

                <motion.div
                    className={styles.sliderContainer}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        spaceBetween={30}
                        slidesPerView={1}
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        className={styles.swiperContainer}
                    >
                        {testimonialsData.map((item) => (
                            <SwiperSlide key={item.id} className={styles.slide}>
                                <FaQuoteLeft className={styles.quoteIcon} />
                                <p className={styles.comment}>"{item.comment}"</p>
                                <div className={styles.stars}>
                                    {[...Array(item.rating)].map((_, i) => (
                                        <FaStar key={i} className={styles.star} />
                                    ))}
                                </div>
                                <div className={styles.author}>
                                    <h4>{item.name}</h4>
                                    <span>{item.role}</span>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;
