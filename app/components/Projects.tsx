"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Projects() {
    const [filter, setFilter] = useState("all");

    const isVisible = (category: string) => filter === "all" || filter === category;

    return (
        <section className="projects" id="projects">
            <div className="container">
                <motion.span
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="section-label"
                >Portfolio</motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                    className="section-title scramble-text"
                >Featured Projects</motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="section-subtitle"
                >A selection of things I&apos;ve designed — from product interfaces to design systems.</motion.p>

                {/* Filter Tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="project-filters"
                >
                    <button className={`filter-btn ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>All</button>
                    <button className={`filter-btn ${filter === "ux" ? "active" : ""}`} onClick={() => setFilter("ux")}>Product Design</button>
                    <button className={`filter-btn ${filter === "ui" ? "active" : ""}`} onClick={() => setFilter("ui")}>Interaction & UI</button>
                </motion.div>

                <div className="projects-grid">
                    {/* Project 1 — Project Placeholder 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                        className={`project-card holo-card gradient-border-wrap ${isVisible("ux") ? "" : "hidden-card"}`}
                        style={{ animation: isVisible("ux") ? "fadeInUp 0.5s ease forwards" : "" }}
                    >
                        <div className="grid-overlay"></div>
                        <div className="project-card-header" style={{ padding: 0, overflow: 'hidden', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255, 255, 255, 0.02)' }}>
                            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(45deg, rgba(188, 19, 254, 0.2), rgba(0, 243, 255, 0.1))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
                                🎨
                            </div>
                        </div>
                        <div className="project-card-body" style={{ marginTop: '1rem' }}>
                            <span className="project-badge">Featured</span>
                            <h3>FinTech Dashboard Redesign</h3>
                            <p>A comprehensive redesign of a consumer banking portal, focusing on accessibility, clear data visualization, and streamlined transaction workflows.</p>
                            <div className="project-tech">
                                <span className="tech-tag">Figma</span>
                                <span className="tech-tag">User Research</span>
                                <span className="tech-tag">Prototyping</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Project 2 — Project Placeholder 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className={`project-card holo-card gradient-border-wrap ${isVisible("ui") ? "" : "hidden-card"}`}
                        style={{ animation: isVisible("ui") ? "fadeInUp 0.5s ease forwards" : "" }}
                    >
                        <div className="grid-overlay"></div>
                        <div className="project-card-header" style={{ padding: 0, overflow: 'hidden', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255, 255, 255, 0.02)' }}>
                            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(45deg, rgba(0, 243, 255, 0.2), rgba(0, 255, 65, 0.1))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
                                📱
                            </div>
                        </div>
                        <div className="project-card-body" style={{ marginTop: '1rem' }}>
                            <span className="project-badge">Mobile App</span>
                            <h3>Health Tracking Application</h3>
                            <p>An intuitive mobile experience for tracking daily habits, workouts, and nutrition. Designed with a focus on micro-interactions and engaging empty states.</p>
                            <div className="project-tech">
                                <span className="tech-tag">UX/UI Design</span>
                                <span className="tech-tag">Wireframing</span>
                                <span className="tech-tag">Motion Design</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Project 3 — Project Placeholder 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        className={`project-card holo-card gradient-border-wrap ${isVisible("ux") ? "" : "hidden-card"}`}
                        style={{ animation: isVisible("ux") ? "fadeInUp 0.5s ease forwards" : "" }}
                    >
                        <div className="grid-overlay"></div>
                        <div className="project-card-header" style={{ padding: 0, overflow: 'hidden', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255, 255, 255, 0.02)' }}>
                            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(45deg, rgba(255, 0, 85, 0.2), rgba(188, 19, 254, 0.1))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
                                🧩
                            </div>
                        </div>
                        <div className="project-card-body" style={{ marginTop: '1rem' }}>
                            <span className="project-badge">System</span>
                            <h3>Enterprise Design System</h3>
                            <p>Created and scaled a comprehensive design system for an enterprise SaaS platform, bridging the gap between design and engineering teams.</p>
                            <div className="project-tech">
                                <span className="tech-tag">Design Systems</span>
                                <span className="tech-tag">Tokens</span>
                                <span className="tech-tag">Accessibility</span>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
