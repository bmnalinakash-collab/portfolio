"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("loading");

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch("https://formspree.io/f/xpwdzgke", {
                method: "POST",
                body: formData,
                headers: { Accept: "application/json" },
            });

            if (response.ok) {
                setStatus("success");
                form.reset();
                setTimeout(() => setStatus("idle"), 5000);
            } else {
                throw new Error("Failed");
            }
        } catch {
            setStatus("error");
            setTimeout(() => setStatus("idle"), 5000);
        }
    };

    return (
        <section className="contact" id="contact">
            <div className="container">
                <motion.span
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="section-label"
                >Contact</motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                    className="section-title scramble-text"
                >Let&apos;s Connect</motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="section-subtitle"
                >Have a project in mind, or just want to chat about UX, interaction design, or digital products? Reach out!</motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="contact-links"
                >
                    <a href="mailto:nalinakash@gmail.com" className="contact-link">
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                        </svg>
                        nalinakash@gmail.com
                    </a>
                    <a href="https://www.linkedin.com/in/nalinakash/" target="_blank" className="contact-link" rel="noreferrer">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                        LinkedIn
                    </a>
                    <a href="https://behance.net/nalinakash" target="_blank" className="contact-link" rel="noreferrer">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M22 7h-7v2h7V7zm1.154 5.253c.12-.44.17-.996.17-1.666 0-.82-.144-1.503-.432-2.046-.432-.824-1.1-1.353-2.003-1.59-.44-.12-.916-.176-1.428-.176H14.15v10.45h5.505c1.19 0 2.096-.282 2.718-.847.603-.54.912-1.316.912-2.316 0-.66-.11-1.22-.323-1.68-.214-.46-.532-.803-.955-1.026.495-.12.89-.356 1.19-.71.306-.356.467-.803.467-1.344zm-3.21 2.87c0 .542-.198.92-.594 1.135-.29.155-.742.232-1.356.232h-1.6v-3h1.665c.614 0 1.054.072 1.32.215.353.187.535.545.565 1.074v.344zm-.29-3.955c0 .485-.164.832-.493 1.04-.268.17-.674.256-1.218.256h-1.442v-2.7h1.512c.495 0 .86.09 1.096.27.3.23.45.586.45 1.07v.064zM2.08 7.37H8.3c1.77 0 3.03.42 3.78 1.25.75.83 1.12 1.96 1.12 3.38 0 1.42-.37 2.55-1.12 3.38-.75.83-2.01 1.25-3.78 1.25H2.08v-9.26zm3.33 3.37v2.52H7c.65 0 1.13-.15 1.44-.45.31-.3.47-.73.47-1.29 0-.56-.16-.99-.47-1.29-.31-.3-.79-.45-1.44-.45H5.41z" />
                        </svg>
                        Behance
                    </a>
                </motion.div>

                {/* Contact Form */}
                <motion.form
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="contact-form"
                    id="contact-form"
                    onSubmit={handleSubmit}
                >
                    <div className="form-group">
                        <label htmlFor="name">Your Name</label>
                        <input type="text" name="name" id="name" required placeholder="John Doe" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Your Email</label>
                        <input type="email" name="email" id="email" required placeholder="john@example.com" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea name="message" id="message" required placeholder="Hey Nalin, I'd love to chat about..."></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary magnetic" disabled={status === "loading"}>
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <line x1="22" y1="2" x2="11" y2="13" />
                            <polygon points="22 2 15 22 11 13 2 9 22 2" />
                        </svg>
                        {status === "loading" ? "Sending..." : "Send Message"}
                    </button>

                    <div className={`form-status ${status === "success" || status === "error" ? "show" : ""} ${status === "error" ? "error" : ""}`} id="form-status">
                        {status === "success" && "✓ Message sent successfully!"}
                        {status === "error" && "✗ Something went wrong. Try emailing directly."}
                    </div>
                </motion.form>
            </div>
        </section>
    );
}
