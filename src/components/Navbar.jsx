import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', to: 'home' },
        { name: 'About', to: 'about' },
        { name: 'Skills', to: 'skills' },
        { name: 'Projects', to: 'projects' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
                {/* Logo */}
                <Link
                    to="home"
                    smooth={true}
                    duration={500}
                    className="text-2xl font-bold tracking-tighter cursor-pointer text-white flex items-center gap-1"
                >
                    <span className="text-gradient">K</span>runali.
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    <ul className="flex space-x-8 mt-1">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    to={link.to}
                                    smooth={true}
                                    duration={500}
                                    offset={-70}
                                    className="text-slate-300 hover:text-white hover:text-gradient transition-all cursor-pointer text-sm font-medium tracking-wide"
                                    activeClass="text-white text-gradient"
                                    spy={true}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <a
                        href="https://github.com/krunalisonawane"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-slate-200 hover:-translate-y-0.5 transition-all"
                    >
                        <Github size={20} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/krunali-sonawane-a435bb34a/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-blue-500 hover:-translate-y-0.5 transition-all"
                    >
                        <Linkedin size={20} />
                    </a>
                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden text-slate-300 hover:text-white focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden glass-panel absolute top-full left-0 w-full flex flex-col py-4 px-6 border-t-0 shadow-2xl">
                    <ul className="flex flex-col space-y-4 mb-6">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    to={link.to}
                                    smooth={true}
                                    duration={500}
                                    offset={-70}
                                    className="text-slate-300 hover:text-white block w-full text-lg cursor-pointer"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="flex gap-4 pt-4 border-t border-white/10">
                        <a href="https://github.com/krunalisonawane" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-200 hover:-translate-y-0.5 transition-all">
                            <Github size={24} />
                        </a>
                        <a href="https://www.linkedin.com/in/krunali-sonawane-a435bb34a/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-500 hover:-translate-y-0.5 transition-all">
                            <Linkedin size={24} />
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
