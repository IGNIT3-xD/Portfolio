import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

const Navbar = () => {
    const [darkMode, setDarkMode] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const toggleDarkMode = () => {
        if (darkMode) {
            document.documentElement.classList.remove('dark')
        }
        else {
            document.documentElement.classList.add('dark');
        }
        setDarkMode(!darkMode)
    }

    const links = [
        { name: 'Home', id: 'hero' },
        { name: 'About', id: 'about' },
        { name: 'Skills', id: 'skills' },
        { name: 'Projects', id: 'projects' },
        { name: 'Contact', id: 'contact' }
    ]

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <nav className={`${scrolled ? 'backdrop-blur-md shadow-md' : 'bg-transparent'} transition-all duration-300 fixed z-50 left-0 right-0 py-3 px-4`}>
            <div className='max-w-7xl mx-auto'>
                <div className='flex items-center justify-between'>
                    <div>
                        <span className='text-xl bg-linear-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent font-medium'>Imran Ali's Portfolio</span>
                    </div>
                    <div className='hidden md:flex items-center gap-8'>
                        {
                            links.map(link =>
                                <button onClick={() => scrollToSection(link.id)} className='transition-all duration-300 hover:text-emerald-500 dark:hover:text-emerald-500 hover:underline text-slate-700 dark:text-slate-300' key={link.id}>{link.name}</button>
                            )
                        }
                    </div>
                    <div>
                        <button onClick={toggleDarkMode} aria-label="Toggle dark mode" className='p-2 cursor-pointer rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-900 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white'>{darkMode ? <Sun className="text-yellow-400" /> : <Moon />}</button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;