"use client";
import { motion } from "framer-motion";

export default function Skills() {
    return (
        <section className="skills" id="skills">
            <div className="container">
                <motion.span
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="section-label"
                >Tech Stack</motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                    className="section-title scramble-text"
                >Skills & Technologies</motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="section-subtitle"
                >The tools I use to turn ideas into working products.</motion.p>
                <div className="skills-grid">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                        className="skill-group holo-card scan-line gradient-border-wrap"
                    >
                        <div className="grid-overlay"></div>
                        <h3 className="skill-group-title">Languages</h3>
                        <div className="skill-tags stagger-reveal">
                            <span className="skill-tag">Python</span>
                            <span className="skill-tag">SQL</span>
                            <span className="skill-tag">TypeScript</span>
                            <span className="skill-tag">VBA</span>
                        </div>
                        <div className="skill-bar-group">
                            <div className="skill-bar-item">
                                <div className="skill-bar-header"><span className="skill-bar-name">Python</span><span className="skill-bar-pct">90%</span></div>
                                <div className="skill-bar-track">
                                    <div className="skill-bar-fill" data-width="90"></div>
                                </div>
                            </div>
                            <div className="skill-bar-item">
                                <div className="skill-bar-header"><span className="skill-bar-name">SQL</span><span className="skill-bar-pct">85%</span></div>
                                <div className="skill-bar-track">
                                    <div className="skill-bar-fill" data-width="85"></div>
                                </div>
                            </div>
                            <div className="skill-bar-item">
                                <div className="skill-bar-header"><span className="skill-bar-name">TypeScript</span><span className="skill-bar-pct">75%</span></div>
                                <div className="skill-bar-track">
                                    <div className="skill-bar-fill" data-width="75"></div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="skill-group holo-card scan-line gradient-border-wrap"
                    >
                        <div className="grid-overlay"></div>
                        <h3 className="skill-group-title">Frameworks & Platforms</h3>
                        <div className="skill-tags stagger-reveal">
                            <span className="skill-tag">Next.js</span>
                            <span className="skill-tag">Streamlit</span>
                            <span className="skill-tag">Supabase</span>
                            <span className="skill-tag">FAISS</span>
                            <span className="skill-tag">Power BI</span>
                            <span className="skill-tag">HuggingFace</span>
                        </div>
                        <div className="skill-bar-group">
                            <div className="skill-bar-item">
                                <div className="skill-bar-header"><span className="skill-bar-name">Next.js</span><span className="skill-bar-pct">80%</span></div>
                                <div className="skill-bar-track">
                                    <div className="skill-bar-fill" data-width="80"></div>
                                </div>
                            </div>
                            <div className="skill-bar-item">
                                <div className="skill-bar-header"><span className="skill-bar-name">Power BI</span><span className="skill-bar-pct">85%</span></div>
                                <div className="skill-bar-track">
                                    <div className="skill-bar-fill" data-width="85"></div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        className="skill-group holo-card scan-line gradient-border-wrap"
                    >
                        <div className="grid-overlay"></div>
                        <h3 className="skill-group-title">AI / Machine Learning</h3>
                        <div className="skill-tags stagger-reveal">
                            <span className="skill-tag">Prompt Engineering</span>
                            <span className="skill-tag">RAG Pipelines</span>
                            <span className="skill-tag">GPT-4o</span>
                            <span className="skill-tag">Gemini API</span>
                            <span className="skill-tag">Llama 3</span>
                            <span className="skill-tag">BERT</span>
                            <span className="skill-tag">Deepgram</span>
                        </div>
                        <div className="skill-bar-group">
                            <div className="skill-bar-item">
                                <div className="skill-bar-header"><span className="skill-bar-name">Prompt Engineering</span><span className="skill-bar-pct">95%</span></div>
                                <div className="skill-bar-track">
                                    <div className="skill-bar-fill" data-width="95"></div>
                                </div>
                            </div>
                            <div className="skill-bar-item">
                                <div className="skill-bar-header"><span className="skill-bar-name">RAG Pipelines</span><span className="skill-bar-pct">85%</span></div>
                                <div className="skill-bar-track">
                                    <div className="skill-bar-fill" data-width="85"></div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        className="skill-group holo-card scan-line gradient-border-wrap"
                    >
                        <div className="grid-overlay"></div>
                        <h3 className="skill-group-title">Tools & Methods</h3>
                        <div className="skill-tags stagger-reveal">
                            <span className="skill-tag">Docker</span>
                            <span className="skill-tag">Git</span>
                            <span className="skill-tag">Advanced Excel</span>
                            <span className="skill-tag">Predictive Modelling</span>
                            <span className="skill-tag">Time Series</span>
                            <span className="skill-tag">Data Storytelling</span>
                        </div>
                        <div className="skill-bar-group">
                            <div className="skill-bar-item">
                                <div className="skill-bar-header"><span className="skill-bar-name">Docker</span><span className="skill-bar-pct">70%</span></div>
                                <div className="skill-bar-track">
                                    <div className="skill-bar-fill" data-width="70"></div>
                                </div>
                            </div>
                            <div className="skill-bar-item">
                                <div className="skill-bar-header"><span className="skill-bar-name">Git</span><span className="skill-bar-pct">80%</span></div>
                                <div className="skill-bar-track">
                                    <div className="skill-bar-fill" data-width="80"></div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
