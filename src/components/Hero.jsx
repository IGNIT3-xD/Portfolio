import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
    const badgeRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const descriptionRef = useRef(null);
    const socialLinksRef = useRef(null);
    const buttonsRef = useRef(null);
    const arrowRef = useRef(null);

    useEffect(() => {
        // Create a timeline for staggered animations
        const tl = gsap.timeline();

        // Badge animation - fade in and slide down
        tl.fromTo(badgeRef.current, 
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
            0
        );

        // Title animation - fade in and slide up with letter reveal effect
        tl.fromTo(titleRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1.4, ease: 'power2.out' },
            0.2
        );

        // Subtitle animation
        tl.fromTo(subtitleRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1.4, ease: 'power2.out' },
            0.4
        );

        // Description animation
        tl.fromTo(descriptionRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1, ease: 'power2.out' },
            0.6
        );

        // Social links animation - stagger
        tl.fromTo('.social-link',
            { opacity: 0, scale: 0.8, y: 10 },
            { opacity: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'back.out' },
            0.8
        );

        // Buttons animation
        tl.fromTo(buttonsRef.current?.children,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out' },
            1
        );

        // Arrow animation - continuous bounce
        tl.to(arrowRef.current,
            { y: 10, duration: 0.6, yoyo: true, repeat: -1, ease: 'sine.inOut' },
            1.2
        );

        return () => tl.kill();
    }, []);

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <div id='hero' className='min-h-screen relative flex items-center justify-center overflow-hidden'>
            {/* Bg */}
            <div className='absolute z-0 inset-0'>
                <img className='w-full h-full object-cover opacity-20' src="/bg.jpeg" alt="Background image" loading='lazy' />
            </div>
            <div className='absolute inset-0 bg-linear-to-b from-white/50 via-white/70 to-white
            dark:bg-linear-to-b dark:from-slate-900/50 dark:via-slate-900/70 dark:to-slate-900'></div>

            {/* Content */}
            <div className='z-20 relative max-w-5xl lg:mt-20 mx-auto text-center'>
                <div ref={badgeRef} className='w-fit mx-auto px-4 py-2 font-medium bg-emerald-50 border border-emerald-400 text-emerald-700 rounded-full dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400 transition-colors duration-300'>
                    Available for new opportunities
                </div>
                <h1 ref={titleRef} className='text-slate-900 dark:text-white text-5xl md:text-7xl my-6'>
                    Hi, I'm <span className="bg-linear-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">Imran Ali</span>
                </h1>
                <h2 ref={subtitleRef} className='text-4xl md:text-6xl text-slate-700 dark:text-slate-200'>
                    MERN Stack Developer
                </h2>
                <p ref={descriptionRef} className='my-6 text-2xl md:text-3xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto'>
                    Building full-stack web applications with MongoDB, Express, React, and Node.js
                </p>
                <div ref={socialLinksRef} className="flex gap-4 justify-center mb-12">
                    <a
                        href="https://github.com/IGNIT3-xD"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='social-link p-3 rounded-full transition-all duration-300 hover:scale-110 bg-slate-200 hover:bg-slate-300 text-slate-900 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white'>
                        <Github className="w-6 h-6" />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/imran-ali-mern/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='social-link p-3 rounded-full transition-all duration-300 hover:scale-110 bg-slate-200 hover:bg-slate-300 text-slate-900 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white'>
                        <Linkedin className="w-6 h-6" />
                    </a>
                    <a
                        href="mailto:md.imranali2046@gmail.com"
                        className='social-link p-3 rounded-full transition-all duration-300 hover:scale-110 bg-slate-200 hover:bg-slate-300 text-slate-900 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white'>
                        <Mail className="w-6 h-6" />
                    </a>
                </div>
                <div ref={buttonsRef} className='space-x-4'>
                    <button onClick={() => scrollToSection('projects')} className='px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-emerald-500/50 cursor-pointer'>View My Work</button>

                    <a href='/Resume.pdf' download={"Imran-Ali's-Resume"} className='px-8 py-4 border rounded-lg transition-all duration-300 hover:scale-105 bg-white hover:bg-slate-50 text-slate-900 border-slate-300 cursor-pointer dark:bg-white/10 dark:hover:bg-white/20 dark:text-white dark:border-white/20'>My Resume</a>
                </div>
                <div ref={arrowRef} className='mt-4 flex items-center justify-center animate-bounce'>
                    <ArrowDown className='w-6 h-6 text-emerald-400' />
                </div>
            </div>
        </div>
    );
};

export default Hero;