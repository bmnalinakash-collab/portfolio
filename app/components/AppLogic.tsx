"use client";

import { useEffect } from "react";

export default function AppLogic() {
    useEffect(() => {
        // Wait for the DOM to render components
        setTimeout(() => {
            // 4. SCROLL-REVEAL ANIMATIONS
            const revealEls = document.querySelectorAll('.reveal');
            const revealObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                            revealObserver.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
            );
            revealEls.forEach(el => revealObserver.observe(el));

            // 4B. STAGGER REVEAL (Cinematic)
            const staggerEls = document.querySelectorAll('.stagger-reveal');
            const staggerObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                            staggerObserver.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.15 }
            );
            staggerEls.forEach(el => staggerObserver.observe(el));

            // 9. ANIMATED STAT COUNTERS
            const counters = document.querySelectorAll('[data-count]');
            const counterObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const el = entry.target;
                            const targetStr = el.getAttribute('data-count');
                            const suffix = el.getAttribute('data-suffix') || '';
                            const isNumber = !isNaN(parseFloat(targetStr || ""));

                            if (isNumber) {
                                const end = parseFloat(targetStr!);
                                const duration = 2000;
                                let startTime: number | null = null;

                                const countUp = (timestamp: number) => {
                                    if (!startTime) startTime = timestamp;
                                    const progress = Math.min((timestamp - startTime) / duration, 1);
                                    const eased = 1 - Math.pow(1 - progress, 3);
                                    const current = Math.floor(eased * end);
                                    el.textContent = current + suffix;
                                    if (progress < 1) {
                                        requestAnimationFrame(countUp);
                                    } else {
                                        el.textContent = targetStr + suffix;
                                    }
                                };
                                requestAnimationFrame(countUp);
                            }
                            counterObserver.unobserve(el);
                        }
                    });
                },
                { threshold: 0.5 }
            );
            counters.forEach(el => counterObserver.observe(el));

            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            // 13. TILT EFFECT ON HOLO CARDS
            if (!prefersReducedMotion) {
                document.querySelectorAll('.holo-card').forEach(card => {
                    const c = card as HTMLElement;
                    const handleMouseMove = (e: Event) => {
                        const mouseEvent = e as MouseEvent;
                        const rect = c.getBoundingClientRect();
                        const x = mouseEvent.clientX - rect.left;
                        const y = mouseEvent.clientY - rect.top;
                        const centerX = rect.width / 2;
                        const centerY = rect.height / 2;
                        const rotateX = ((y - centerY) / centerY) * -3;
                        const rotateY = ((x - centerX) / centerX) * 3;

                        c.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
                    };
                    const handleMouseLeave = () => {
                        c.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
                    };

                    c.addEventListener('mousemove', handleMouseMove);
                    c.addEventListener('mouseleave', handleMouseLeave);
                });
            }

            // 16. MAGNETIC BUTTONS 
            if (!prefersReducedMotion && window.innerWidth > 768) {
                document.querySelectorAll('.magnetic').forEach(btn => {
                    const b = btn as HTMLElement;
                    const handleMouseMove = (e: Event) => {
                        const me = e as MouseEvent;
                        const rect = b.getBoundingClientRect();
                        const x = me.clientX - rect.left - rect.width / 2;
                        const y = me.clientY - rect.top - rect.height / 2;
                        b.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
                    };
                    const handleMouseLeave = () => {
                        b.style.transform = 'translate(0, 0)';
                    };
                    b.addEventListener('mousemove', handleMouseMove);
                    b.addEventListener('mouseleave', handleMouseLeave);
                });
            }

            // 17. TEXT SCRAMBLE
            const scrambleChars = '!@#$%^&*()_+-=[]{}|;:<>?/~`';
            function scrambleText(el: Element) {
                const original = el.getAttribute('data-scramble-text') || el.textContent || "";
                if (!el.hasAttribute('data-scramble-text')) {
                    el.setAttribute('data-scramble-text', original);
                }

                let iterations = 0;
                const totalIterations = original.length * 2;

                const interval = setInterval(() => {
                    el.textContent = original
                        .split('')
                        .map((char, i) => {
                            if (char === ' ' || char === '\n') return char;
                            if (i < iterations / 2) return original[i];
                            return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
                        })
                        .join('');

                    iterations++;
                    if (iterations >= totalIterations) {
                        clearInterval(interval);
                        el.textContent = original;
                    }
                }, 30);
            }

            if (!prefersReducedMotion) {
                const scrambleEls = document.querySelectorAll('.scramble-text');
                const scrambleObserver = new IntersectionObserver(
                    (entries) => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                scrambleText(entry.target);
                                scrambleObserver.unobserve(entry.target);
                            }
                        });
                    },
                    { threshold: 0.3 }
                );
                scrambleEls.forEach(el => scrambleObserver.observe(el));
            }

            // SKILL PROFICIENCY BARS
            function checkSkillScroll() {
                const triggerHeight = window.innerHeight * 0.9;
                const section = document.querySelector('.skills');
                if (!section) return;
                const rect = section.getBoundingClientRect();

                if (rect.top <= triggerHeight) {
                    document.querySelectorAll('.skill-bar-fill').forEach((bar, index) => {
                        const b = bar as HTMLElement;
                        if (!b.classList.contains('animated')) {
                            const width = b.getAttribute('data-width');
                            if (width) {
                                setTimeout(() => {
                                    b.style.width = width + '%';
                                    b.classList.add('animated');
                                }, 100 + (index * 60));
                            }
                        }
                    });
                    window.removeEventListener('scroll', checkSkillScroll);
                }
            }
            window.addEventListener('scroll', checkSkillScroll);
            checkSkillScroll();

        }, 500); // 500ms slight delay to allow React rendering to complete 
    }, []);

    return null;
}
