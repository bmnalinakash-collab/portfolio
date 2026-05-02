"use client";
import { motion } from "framer-motion";

export default function Awards() {
    return (
        <section className="awards" id="awards">
            <div className="container">
                <motion.span
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="section-label"
                >Recognition</motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                    className="section-title scramble-text"
                >Awards & Features</motion.h2>
                <div className="awards-list">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="award-item holo-card gradient-border-wrap"
                    >
                        <div className="grid-overlay"></div>
                        <div className="award-icon">🏆</div>
                        <div>
                            <h4>Best UX Design</h4>
                            <p>Global Design Awards · 2024</p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        className="award-item holo-card gradient-border-wrap"
                    >
                        <div className="grid-overlay"></div>
                        <div className="award-icon">🌟</div>
                        <div>
                            <h4>Site of the Day</h4>
                            <p>Awwwards · 2023</p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        className="award-item holo-card gradient-border-wrap"
                    >
                        <div className="grid-overlay"></div>
                        <div className="award-icon">🎤</div>
                        <div>
                            <h4>Speaker</h4>
                            <p>UX Design Conference · 2023</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
