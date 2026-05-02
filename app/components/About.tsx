"use client";
import { motion } from "framer-motion";

export default function About() {
    return (
        <section className="about" id="about">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="about-text"
                >
                    <span className="section-label">About Me</span>
                    <h2 className="section-title">Crafting Intuitive<br />Digital Experiences</h2>
                    <p>I&apos;m a UX Designer passionate about building products that solve real problems. With a focus on user-centered design, I specialize in translating complex requirements into elegant, accessible, and intuitive interfaces.</p>
                    <p>I combine a creative mindset with a love for clean interaction design and structured research. Whether it&apos;s conducting user testing, prototyping seamless workflows, or building design systems, I focus on delivering measurable impact through design.</p>
                    <div className="about-stats">
                        <div className="stat-card gradient-border-wrap">
                            <div className="stat-number" data-count="3" data-suffix="+">0</div>
                            <div className="stat-label">Years Exp</div>
                        </div>
                        <div className="stat-card gradient-border-wrap">
                            <div className="stat-number" data-count="15" data-suffix="+">0</div>
                            <div className="stat-label">Projects</div>
                        </div>
                        <div className="stat-card gradient-border-wrap">
                            <div className="stat-number" data-count="10" data-suffix="K+">0</div>
                            <div className="stat-label">Users Impacted</div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="about-highlights-row"
                >
                    <div className="highlight-card holo-card gradient-border-wrap hud-corners anti-gravity">
                        <div className="grid-overlay"></div>
                        <div className="highlight-icon">🎨</div>
                        <div>
                            <h4>UI/UX Design</h4>
                            <p>Designing clean, intuitive interfaces — because the best features are useless without the right experience.</p>
                        </div>
                    </div>
                    <div className="highlight-card holo-card gradient-border-wrap hud-corners anti-gravity anti-gravity-delay-1">
                        <div className="grid-overlay"></div>
                        <div className="highlight-icon">🔍</div>
                        <div>
                            <h4>User Research</h4>
                            <p>Conducting in-depth user interviews, usability testing, and qualitative analysis to inform product decisions.</p>
                        </div>
                    </div>
                    <div className="highlight-card holo-card gradient-border-wrap hud-corners anti-gravity anti-gravity-delay-2">
                        <div className="grid-overlay"></div>
                        <div className="highlight-icon">✨</div>
                        <div>
                            <h4>Interaction Design</h4>
                            <p>Crafting micro-interactions, seamless workflows, and engaging prototypes using modern design tools.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
