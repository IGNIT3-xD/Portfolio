import React from 'react';
import { CodeXml, Rocket, Users } from 'lucide-react';

const About = () => {
    const highlights = [
        {
            icon: CodeXml,
            title: 'Clean Code',
            description: 'Writing maintainable, scalable, and efficient code following best practices'
        },
        {
            icon: Rocket,
            title: 'Fast Delivery',
            description: 'Delivering high-quality projects on time with agile methodologies'
        },
        {
            icon: Users,
            title: 'Collaboration',
            description: 'Working effectively in teams and communicating with stakeholders'
        }
    ];

    return (
        <div id='about' className='my-10 px-10 max-w-6xl mx-auto'>
            <div className='text-center'>
                <h1 className='text-4xl md:text-5xl text-slate-900 dark:text-white mb-4'>About Me</h1>
                <div className='w-28 h-1 bg-emerald-500 mx-auto'></div>
            </div>
            <div className='mt-8 grid md:grid-cols-2 gap-12 items-center'>
                <div>
                    <p className='text-lg mb-6 text-slate-600 dark:text-slate-300'>
                        I'm a passionate MERN stack developer with expertise in building modern, responsive,
                        and user-friendly web applications. I love turning complex problems into simple,
                        beautiful, and intuitive solutions.
                    </p>
                    <p className='text-lg mb-6 text-slate-600 dark:text-slate-300'>
                        With a strong foundation in both frontend and backend development, I create
                        end-to-end solutions that deliver real value to users and businesses.
                    </p>
                    <p className='text-lg text-slate-600 dark:text-slate-300'>
                        When I'm not coding, you can find me exploring new technologies, contributing to
                        open-source projects, or sharing knowledge with the developer community.
                    </p>
                </div>
                <div>
                    {
                        highlights.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div key={index} className='p-6 border rounded-lg transition-all duration-300 bg-white border-slate-200 hover:border-emerald-500 hover:shadow-lg dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10' >
                                    <div className="flex items-start gap-4">
                                        <div className='p-3 rounded-lg bg-emerald-100 dark:bg-emerald-500/10'>
                                            <Icon className="w-6 h-6 text-emerald-400" />
                                        </div>
                                        <div>
                                            <h3 className='text-xl mb-2 text-slate-900 dark:text-white'>
                                                {item.title}
                                            </h3>
                                            <p className='text-slate-600 dark:text-slate-400'>
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                </div>
            </div>
        </div>
    );
};

export default About;