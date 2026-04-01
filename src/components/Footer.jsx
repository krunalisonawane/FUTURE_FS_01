import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full glass-nav mt-auto py-8">
            <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex flex-col items-center md:items-start">
                    <h3 className="text-xl font-bold tracking-tighter text-white">
                        <span className="text-gradient">K</span>runali.
                    </h3>
                    <p className="text-slate-400 text-sm mt-2">
                        Building smart solutions for real-world problems.
                    </p>
                </div>

                <div className="flex items-center space-x-6">
                    <a
                        href="https://github.com/krunalisonawane"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-slate-200 hover:-translate-y-1 transition-all"
                        aria-label="GitHub"
                    >
                        <Github size={20} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/krunali-sonawane-a435bb34a/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-blue-500 hover:-translate-y-1 transition-all"
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={20} />
                    </a>
                    <a
                        href="mailto:krunalisonawane17@gmail.com"
                        className="text-slate-400 hover:text-primary hover:-translate-y-1 transition-all"
                        aria-label="Email"
                    >
                        <Mail size={20} />
                    </a>
                </div>

                <div className="text-slate-500 text-sm flex items-center gap-1">
                    &copy; {currentYear} Krunali Sonawane. Made with <Heart size={14} className="text-red-500" />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
