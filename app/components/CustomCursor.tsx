"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
    const [mounted, setMounted] = useState(false);
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Spring config for smooth following mimicking lerp 0.1
    const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
    const cx = useSpring(cursorX, springConfig);
    const cy = useSpring(cursorY, springConfig);

    useEffect(() => {
        const t = setTimeout(() => setMounted(true), 0);
        return () => clearTimeout(t);
    }, []);

    useEffect(() => {
        if (!mounted) return;
        // Only show custom cursor glow on non-mobile devices (width > 768px in original script)
        if (window.innerWidth <= 768) return;

        // Fallback: If preferences reduced motion, don't show the custom animated cursor glow
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        window.addEventListener("mousemove", moveCursor);
        return () => {
            window.removeEventListener("mousemove", moveCursor);
        };
    }, [cursorX, cursorY]);

    if (!mounted) return null;

    return (
        <>
            <motion.div
                id="cursor-glow"
                className="cursor-glow"
                style={{
                    left: cx,
                    top: cy,
                }}
            />
        </>
    );
}
