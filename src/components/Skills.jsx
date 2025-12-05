import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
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

            // Animate skill cards
            gsap.utils.toArray('.skill-card').forEach((card, index) => {
                gsap.fromTo(card,
                    { opacity: 0, y: 50, rotateY: -10 },
                    {
                        opacity: 1,
                        y: 0,
                        rotateY: 0,
                        duration: 1,
                        delay: index * 0.15,
                        ease: 'back.out',
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: 'top 70%'
                        }
                    }
                );

                // Hover animation for cards
                card.addEventListener('mouseenter', () => {
                    gsap.to(card, {
                        y: -10,
                        boxShadow: '0 20px 40px rgba(16, 185, 129, 0.2)',
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                });

                card.addEventListener('mouseleave', () => {
                    gsap.to(card, {
                        y: 0,
                        boxShadow: '0 0 0 rgba(16, 185, 129, 0)',
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                });
            });

            // Animate progress bars
            gsap.utils.toArray('.progress-bar').forEach((bar) => {
                gsap.fromTo(bar,
                    { width: 0 },
                    {
                        width: bar.getAttribute('data-width'),
                        duration: 1.5,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: 'top 70%'
                        }
                    }
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const skillCategories = [
        {
            title: 'Frontend',
            skills: [
                { name: 'React', level: 95 },
                { name: 'Next.js', level: 20 },
                { name: 'JavaScript(ES6+)', level: 90 },
                { name: 'HTML/CSS', level: 95 },
                { name: 'Tailwind CSS', level: 90 },
            ]
        },
        {
            title: 'Backend',
            skills: [
                { name: 'Node.js', level: 80 },
                { name: 'Express.js', level: 80 },
                { name: 'MongoDB', level: 85 },
                { name: 'REST APIs', level: 90 },
                { name: 'Authentication', level: 85 }
            ]
        },
        {
            title: 'Tools & Others',
            skills: [
                { name: 'Git/GitHub', level: 90 },
                { name: 'VS Code', level: 95 },
                { name: 'Postman', level: 85 },
                { name: 'Firebase', level: 90 },
                { name: 'Clerk', level: 70 }
            ]
        }
    ];

    return (
        <div ref={containerRef} id='skills' className='max-w-6xl mx-auto px-10 py-10 my-10 bg-slate-50 dark:bg-white/5 rounded-2xl'>
            <div className='text-center'>
                <h1 ref={titleRef} className='text-4xl md:text-5xl text-slate-900 dark:text-white mb-4'> Skills & Technologies</h1>
                <div ref={underlineRef} className='h-1 bg-emerald-500 mx-auto'></div>
            </div>
            <div className='grid md:grid-cols-3 gap-8 my-10'>
                {
                    skillCategories.map((category, i) =>
                        <div key={i} className='skill-card p-8 border rounded-xl transition-all duration-300 bg-white border-slate-200 hover:border-emerald-500 dark:bg-slate-800/50 dark:border-white/10 dark:hover:border-emerald-500/50'>
                            <h3 className="text-2xl mb-6 text-emerald-400">{category.title}</h3>
                            <div className="space-y-6">
                                {category.skills.map((skill, skillIndex) => (
                                    <div key={skillIndex}>
                                        <div className="flex justify-between mb-2">
                                            <span className='text-slate-700 dark:text-slate-300'>
                                                {skill.name}
                                            </span>
                                            <span className="text-emerald-400">{skill.level}%</span>
                                        </div>
                                        <div className='h-2 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700'>
                                            <div className="progress-bar h-full bg-linear-to-r from-emerald-500 to-emerald-400 rounded-full"
                                                data-width={`${skill.level}%`}
                                                style={{ width: 0 }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )
                }
            </div>
        </div >
    );
};

export default Skills;