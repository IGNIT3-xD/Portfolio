import React from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact = () => {
    const contactInfo = [
        {
            icon: Mail,
            label: 'Email',
            value: 'md.imranali2046@gmail.com',
            href: 'mailto:md.imranali2046@gmail.com'
        },
        {
            icon: Phone,
            label: 'Phone',
            value: '+880 1961-698247',
            href: 'tel:+8801961698247'
        },
        {
            icon: MapPin,
            label: 'Location',
            value: 'Narayanganj, Dhaka, Bangladesh',
            href: null
        }
    ];

    return (
        <div id='contact' className='my-10 px-10 py-10 max-w-6xl mx-auto'>
            <div className="text-center mb-16">
                <h2 className='text-4xl md:text-5xl mb-4 text-slate-900 dark:text-white'>
                    Get In Touch
                </h2>
                <div className="w-40 h-1 bg-emerald-500 mx-auto mb-4"></div>
                <p className='max-w-2xl mx-auto text-slate-600 dark:text-slate-400'>
                    Have a project in mind or want to collaborate? Feel free to reach out!
                </p>
            </div>
            <div className='grid md:grid-cols-2 gap-12'>
                <div>
                    <h3 className='text-2xl mb-6 text-slate-900 dark:text-white'>
                        Contact Information
                    </h3>
                    <p className='mb-8 text-slate-600 dark:text-slate-400'>
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                    </p>

                    <div className="space-y-6">
                        {contactInfo.map((item, index) => {
                            const Icon = item.icon;
                            const content = (
                                <div className='flex items-center gap-4 p-4 border rounded-lg transition-all duration-300
                                bg-white border-slate-200 hover:border-emerald-500 hover:shadow-md
                            dark:bg-slate-800/50 dark:border-white/10 dark:hover:border-emerald-500/50'>
                                    <div className='p-3 rounded-lg bg-emerald-100 dark:bg-emerald-500/10'>
                                        <Icon className="w-6 h-6 text-emerald-400" />
                                    </div>
                                    <div>
                                        <div className='text-sm text-slate-500 dark:text-slate-500'>
                                            {item.label}
                                        </div>
                                        <div className='text-slate-900 dark:text-white'>
                                            {item.value}
                                        </div>
                                    </div>
                                </div>
                            );

                            return item.href ? (
                                <a key={index} href={item.href}>
                                    {content}
                                </a>
                            ) : (
                                <div key={index}>{content}</div>
                            );
                        })}
                    </div>
                </div>
                <div>
                    <form className="space-y-6">
                        <div>
                            <label htmlFor="name" className='block text-sm mb-2 text-slate-700 dark:text-slate-300'>
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                className='w-full px-4 py-3 border rounded-lg transition-colors duration-300
                                bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none
                                dark:bg-slate-800/50 dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:outline-none dark:focus:border-emerald-500'
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className='block text-sm mb-2text-slate-700 dark:text-slate-300'>
                                Your Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                className='w-full px-4 py-3 border rounded-lg transition-colors duration-300
                                bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none
                                dark:bg-slate-800/50 dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:outline-none dark:focus:border-emerald-500'
                                placeholder="john@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className='block text-sm mb-2 text-slate-700 dark:text-slate-300'>
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows={5}
                                className='w-full px-4 py-3 border rounded-lg transition-colors duration-300 resize-none
                                    bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none
                                    dark:bg-slate-800/50 dark:border-white/10 dark:text-white dark:placeholder-slate-500 dark:focus:outline-none dark:focus:border-emerald-500'
                                placeholder="Tell me about your project..."
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full px-6 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/50"
                        >
                            <span>Send Message</span>
                            <Send className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>

            {/* Footer */}
            <div className='mt-24 pt-8 border-t text-center border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400'>
                <p>&copy; {new Date().getFullYear()} Imran Ali. All rights reserved.</p>
            </div>
        </div>
    );
};

export default Contact;