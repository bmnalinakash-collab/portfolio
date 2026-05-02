"use client";

import { motion } from "framer-motion";

export default function Work() {
    const projects = [
        {
            title: "Fintech Dashboard",
            desc: "A comprehensive financial overview platform with intuitive data visualization and actionable insights.",
            tags: ["React", "D3.js", "Tailwind"]
        },
        {
            title: "E-Commerce Experience",
            desc: "A streamlined shopping journey focusing on conversion rate optimization and user retention strategies.",
            tags: ["Next.js", "Framer Motion", "Stripe"]
        },
        {
            title: "Healthcare Portal",
            desc: "A secure, WCAG-compliant patient management system created for medical professionals and clinics.",
            tags: ["Vue", "Node.js", "PostgreSQL"]
        },
        {
            title: "Creative Agency Site",
            desc: "An immersive, animation-rich landing page demonstrating high-end interaction design.",
            tags: ["Three.js", "GSAP", "WebGL"]
        }
    ];

    return (
        <section id="work" className="py-24 px-6 max-w-5xl mx-auto min-h-screen flex flex-col justify-center">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-4 mb-16"
            >
                <span className="text-[#f5a623] font-mono text-sm tracking-wider">[ FEATURED PROJECTS ]</span>
                <div className="h-[1px] bg-white/10 flex-grow" />
            </motion.div>

            <motion.h2
                className="text-4xl sm:text-6xl font-space font-bold mb-16 tracking-tight leading-tight"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
                Selected work showcasing <br className="hidden md:block" />
                <span className="text-neutral-500">design and interaction.</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: index % 2 === 0 ? 0.1 : 0.2, ease: [0.16, 1, 0.3, 1] }}
                        key={index}
                        className="group relative rounded-[24px] p-8 sm:p-10 bg-white/[0.03] backdrop-blur-[12px] border border-white/10 hover:border-white/20 hover:scale-[1.02] transition-all duration-500 flex flex-col justify-between min-h-[400px]"
                    >
                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-8">
                            {project.tags.map((tag) => (
                                <span key={tag} className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-neutral-400">
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* Content */}
                        <div className="relative z-10 mt-auto">
                            <h3 className="text-3xl font-space font-semibold mb-4 text-white group-hover:text-[#f5a623] transition-colors duration-300">{project.title}</h3>
                            <p className="text-neutral-400 text-lg font-sans leading-relaxed">
                                {project.desc}
                            </p>
                        </div>

                        {/* Hover glow effect behind content */}
                        <div className="absolute inset-0 rounded-[24px] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
