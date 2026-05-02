"use client";

import { useEffect, useRef, useState } from "react";

function ParticleCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (window.innerWidth < 768) return; // disable on mobile

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let particles: {
            x: number;
            y: number;
            vx: number;
            vy: number;
            r: number;
            o: number;
        }[] = [];

        let raf: number;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };

        const initParticles = () => {
            particles = [];
            const count = Math.min(40, Math.floor((canvas.width * canvas.height) / 20000));

            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: (Math.random() - 0.5) * 0.3,
                    r: Math.random() * 1.5 + 0.5,
                    o: Math.random() * 0.4 + 0.2,
                });
            }
        };

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(168,133,247,${p.o})`;
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const dx = p.x - particles[j].x;
                    const dy = p.y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(168,133,247,${0.06 * (1 - dist / 120)})`;
                        ctx.stroke();
                    }
                }
            });

            raf = requestAnimationFrame(draw);
        };

        resize();
        draw();

        window.addEventListener("resize", resize);

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(raf);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 -z-10" />;
}

export default function Hero() {
    const [typedText, setTypedText] = useState("");

    useEffect(() => {
        const titles = [
            "Frontend Developer",
            "Next.js Specialist",
            "Building Modern Web Apps",
        ];

        let titleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let timeout: NodeJS.Timeout;

        const type = () => {
            const current = titles[titleIndex];

            if (isDeleting) {
                setTypedText(current.substring(0, charIndex - 1));
                charIndex--;
            } else {
                setTypedText(current.substring(0, charIndex + 1));
                charIndex++;
            }

            let speed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === current.length) {
                speed = 1500;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                titleIndex = (titleIndex + 1) % titles.length;
                speed = 400;
            }

            timeout = setTimeout(type, speed);
        };

        timeout = setTimeout(type, 1000);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">

            {/* Background */}
            <ParticleCanvas />

            {/* Content */}
            <div className="z-10 max-w-2xl">
                <p className="text-gray-400 mb-2">Hello, I&apos;m</p>

                <h1 className="text-5xl md:text-6xl font-bold mb-4">
                    Nalin Akash
                </h1>

                <p className="text-lg md:text-xl text-gray-400 h-8">
                    {typedText}
                    <span className="animate-pulse">|</span>
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <a
                        href="#projects"
                        className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:opacity-90 transition"
                    >
                        View Projects
                    </a>

                    <a
                        href="#contact"
                        className="px-6 py-3 border border-gray-500 rounded-lg hover:bg-white hover:text-black transition"
                    >
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
}