import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const underlineRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Title and underline animation
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 70%'
                }
            });

            tl.fromTo(titleRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
            )
                .fromTo(underlineRef.current,
                    { width: 0 },
                    { width: 240, duration: 0.8, ease: 'power2.out' },
                    0.2
                );

            // Animate project cards with stagger and 3D effect
            gsap.utils.toArray('.project-card').forEach((card, index) => {
                gsap.fromTo(card,
                    {
                        opacity: 0,
                        y: 60,
                        rotateX: 20,
                        scale: 0.9
                    },
                    {
                        opacity: 1,
                        y: 0,
                        rotateX: 0,
                        scale: 1,
                        duration: 0.8,
                        delay: index * 0.1,
                        ease: 'back.out',
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: 'top 70%'
                        }
                    }
                );

                // Image hover effect with parallax
                const imageEl = card.querySelector('.project-image');
                card.addEventListener('mouseenter', () => {
                    gsap.to(card, {
                        y: -15,
                        boxShadow: '0 30px 60px rgba(16, 185, 129, 0.3)',
                        duration: 0.4,
                        ease: 'power2.out'
                    });

                    gsap.to(imageEl, {
                        scale: 1.2,
                        duration: 0.6,
                        ease: 'power2.out'
                    });
                });

                card.addEventListener('mouseleave', () => {
                    gsap.to(card, {
                        y: 0,
                        boxShadow: '0 0 0 rgba(16, 185, 129, 0)',
                        duration: 0.4,
                        ease: 'power2.out'
                    });

                    gsap.to(imageEl, {
                        scale: 1,
                        duration: 0.6,
                        ease: 'power2.out'
                    });
                });

                // Floating animation for cards on hover
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = (y - centerY) / 10;
                    const rotateY = (centerX - x) / 10;

                    gsap.to(card, {
                        rotateX: rotateX,
                        rotateY: rotateY,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                });

                card.addEventListener('mouseleave', () => {
                    gsap.to(card, {
                        rotateX: 0,
                        rotateY: 0,
                        duration: 0.4,
                        ease: 'power2.out'
                    });
                });
            });

            // Animate tech tags with stagger
            gsap.utils.toArray('.tech-tag').forEach((tag, index) => {
                gsap.fromTo(tag,
                    { opacity: 0, scale: 0.5, y: 10 },
                    {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        duration: 0.5,
                        delay: index * 0.05,
                        ease: 'back.out',
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: 'top 70%'
                        }
                    }
                );
            });

            // Animate action buttons
            gsap.utils.toArray('.action-btn').forEach((btn, index) => {
                gsap.fromTo(btn,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        delay: index * 0.08,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: 'top 70%'
                        }
                    }
                );

                // Button hover effect
                btn.addEventListener('mouseenter', () => {
                    gsap.to(btn, {
                        scale: 1.1,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                });

                btn.addEventListener('mouseleave', () => {
                    gsap.to(btn, {
                        scale: 1,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);
    const projects = [
        {
            title: 'Life Share',
            description: 'LifeShare is a modern, user-friendly blood donation platform designed to connect blood donors and recipients across the world. Users can easily browse available donors, view their details, and manage their own donor profile after authentication.',
            technologies: ['Next.js', 'Node.js', 'MongoDB', 'Express', 'Clerk'],
            image: './lifeshare.png',
            github: 'https://github.com/IGNIT3-xD/Life-Share',
            live: 'https://life-share-pearl.vercel.app/'
        },
        {
            title: 'Hero Home',
            description: 'HeroHome is a modern web application that connects users with trusted local service providers such as electricians, plumbers, and cleaners. Users can browse services, book appointments, and leave ratings, while providers can manage their listings.',
            technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Swiper.js'],
            image: '/Homehero.png',
            github: 'https://github.com/IGNIT3-xD/Assignment-10-Client',
            live: 'https://herohome-8c1d7.web.app/'
        },
        {
            title: 'WarmPaws',
            description: 'A cozy winter companion platform designed for pet owners to ensure their furry friends stay warm, safe, and healthy. Users can explore local pet care services, winter pet clothing, grooming options, and expert tips - all in one friendly interface',
            technologies: ['React', 'Router', 'Firebase', 'Swiper.js', 'Tailwind CSS'],
            image: '/Warmpaws.png',
            github: 'https://github.com/IGNIT3-xD/Warmpaws',
            live: 'https://warmpaws-assignment-09.web.app/'
        },
        {
            title: 'Hero.io',
            description: 'Full-featured blogging platform with rich text editor, comment system, categories, and user profiles.',
            technologies: ['React', 'Router', 'Local Storage', 'Tailwind CSS'],
            image: '/Heroapps.png',
            github: 'https://github.com',
            live: 'https://hero-io-newgen.netlify.app/'
        },
        {
            title: 'e-TuitionBD (Under construction)',
            description: 'e-TuitionBD is tuitions finder platform where teachers and students will connect. Students can choose expert tutors, schedule sessions etc.',
            technologies: ['React', 'Node.js', 'MongoDB', 'Express.js','TailwindCSS', 'Firebase', 'ImgBB'],
            image: '/eTuition.png',
            github: 'https://github.com/IGNIT3-xD/eTuitionBd',
            live: 'will be upload soon'
        },
        {
            title: 'English Janala',
            description: 'Expand your vocabulary with quick, clear definitions and smart practice tools built to help you learn faster.Your go- to hub for discovering new words, improving language skills, and building confident communication.A simple, powerful way to master new words—learn, review, and grow your vocabulary every day.',
            technologies: ['JavaScript(ES6+)', 'Tailwind CSS'],
            image: '/Englishjanala.png',
            github: 'https://github.com/IGNIT3-xD/English-Janala',
            live: 'https://hero-io-newgen.netlify.app/'
        }
    ];

    return (
        <div ref={containerRef} id='projects' className='max-w-6xl mx-auto my-10 py-10 px-10'>
            <div className='text-center'>
                <h1 ref={titleRef} className='text-4xl md:text-5xl text-slate-900 dark:text-white mb-4'>Featured Projects</h1>
                <div ref={underlineRef} className='h-1 bg-linear-to-r from-emerald-500 to-emerald-600 mx-auto'></div>
                <p className='max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-xl my-4'>
                    Here are some of my recent projects showcasing my skills in full-stack development
                </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
                {
                    projects.map((project, index) => (
                        <div key={index} className='project-card group border rounded-xl overflow-hidden transition-all duration-300 bg-white border-slate-200 hover:border-emerald-500 dark:bg-slate-800/50 dark:border-white/10 dark:hover:border-emerald-500/50' style={{ perspective: '1000px' }}>
                            <div className="relative h-48 overflow-hidden">
                                <img src={project.image} alt={project.title} className="project-image w-full h-full object-cover transition-transform duration-300" />
                                <div className='absolute inset-0 bg-linear-to-t to-transparent from-white opacity-40 dark:from-slate-900 dark:opacity-60'></div>
                            </div>

                            <div className="p-6">
                                <h3 className='text-2xl mb-3 text-slate-900 dark:text-white'>
                                    {project.title}
                                </h3>
                                <p className='mb-4 text-slate-600 dark:text-slate-400'>
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.technologies.map((tech, techIndex) => (
                                        <span
                                            key={techIndex}
                                            className='tech-tag px-3 py-1 rounded-full text-sm bg-emerald-100 text-emerald-700
                                            dark:bg-emerald-500/10 dark:text-emerald-400'>
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className='action-btn flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300
                                        bg-slate-100 hover:bg-slate-200 text-slate-900
                                        dark:bg-white/5 dark:hover:bg-white/10 dark:text-white' >
                                        <Github className="w-4 h-4" />
                                        <span>Code</span>
                                    </a>
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="action-btn flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-all duration-300"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        <span>Live</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
            </div>
        </div >
    );
};

export default Projects;