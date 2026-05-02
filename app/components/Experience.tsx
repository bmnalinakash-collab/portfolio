"use client";
import { motion } from "framer-motion";

export default function Experience() {
    return (
        <section className="experience" id="experience">
            <div className="container">
                <motion.span
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="section-label"
                >Career</motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                    className="section-title scramble-text"
                >Experience</motion.h2>
                <div className="timeline">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="timeline-item"
                    >
                        <div className="timeline-dot"></div>
                        <div className="timeline-date">2023 — Present</div>
                        <div className="timeline-card holo-card gradient-border-wrap">
                            <div className="grid-overlay"></div>
                            <h3>Senior UX Designer</h3>
                            <p className="company">Tech Innovators Inc.</p>
                            <ul>
                                <li>Led the end-to-end redesign of the core SaaS platform, increasing user retention by 25%.</li>
                                <li>Developed and maintained a comprehensive design system used by 50+ engineers and designers.</li>
                                <li>Conducted foundational user research to identify key pain points resulting in a 40% reduction in support tickets.</li>
                            </ul>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        className="timeline-item"
                    >
                        <div className="timeline-dot"></div>
                        <div className="timeline-date">2021 — 2023</div>
                        <div className="timeline-card holo-card gradient-border-wrap">
                            <div className="grid-overlay"></div>
                            <h3>UI/UX Designer</h3>
                            <p className="company">Creative Solutions Agency</p>
                            <ul>
                                <li>Designed responsive web applications and mobile apps for clients across fintech and healthcare sectors.</li>
                                <li>Collaborated closely with product managers to define feature scopes and deliver high-fidelity prototypes.</li>
                                <li>Facilitated usability testing sessions to validate interaction models and navigation flows.</li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
