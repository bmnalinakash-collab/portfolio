"use client";
import { motion } from "framer-motion";

export default function Education() {
    return (
        <section className="education" id="education">
            <div className="container">
                <motion.span
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="section-label"
                >Education</motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                    className="section-title scramble-text"
                >Academic Background</motion.h2>
                <div className="education-grid">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="education-card holo-card gradient-border-wrap"
                    >
                        <div className="grid-overlay"></div>
                        <h3 className="education-degree">MSc Human-Computer Interaction</h3>
                        <p className="education-school">Design University</p>
                        <p className="education-year">2019 — 2021</p>
                        <p>Specialized in user research methodologies, accessible design, and advanced prototyping. Thesis on collaborative digital workspaces.</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        className="education-card holo-card gradient-border-wrap"
                    >
                        <div className="grid-overlay"></div>
                        <h3 className="education-degree">BDes Interaction Design</h3>
                        <p className="education-school">Institute of Design Arts</p>
                        <p className="education-year">2015 — 2019</p>
                        <p>Foundations in visual communication, typography, and interactive media.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
