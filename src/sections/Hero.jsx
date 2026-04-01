import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-scroll';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-16 px-6 md:px-12 relative overflow-hidden">
            <div className="container mx-auto max-w-5xl z-10 grid md:grid-cols-2 gap-12 items-center">

                {/* Left Column - Text Content */}
                <div className="flex flex-col space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="px-4 py-2 rounded-full glass-panel text-sm font-medium text-primary inline-block mb-4">
                            Welcome to my portfolio
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-2 leading-tight">
                            Hi, I'm <br />
                            <span className="text-gradient">Krunali Sonawane</span>
                        </h1>
                    </motion.div>

                    {/* Typing Animation */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-xl md:text-2xl font-medium text-slate-300 h-16"
                    >
                        <TypeAnimation
                            sequence={[
                                'Full Stack Developer',
                                2000,
                                'Computer Science Student',
                                2000,
                                'System Designer',
                                2000,
                                'Problem Solver',
                                2000
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                        />
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-slate-400 text-lg max-w-md leading-relaxed"
                    >
                        "Building smart solutions for real-world problems." Passionate about crafting scalable web applications and intuitive user experiences.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="flex flex-wrap gap-4 pt-4"
                    >
                        <Link
                            to="projects"
                            smooth={true}
                            duration={500}
                            offset={-70}
                            className="btn-primary flex items-center gap-2 cursor-pointer group"
                        >
                            View Projects
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            offset={-70}
                            className="btn-outline flex items-center gap-2 cursor-pointer"
                        >
                            Contact Me
                        </Link>
                    </motion.div>
                </div>

                {/* Right Column - Visual/Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative flex justify-center items-center"
                >
                    {/* Abstract geometric shape as placeholder for image */}
                    <div className="relative w-72 h-72 md:w-96 md:h-96">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/40 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute inset-4 glass-panel rounded-[2rem] flex items-center justify-center border-white/20 overflow-hidden group">
                            {/* 
                 For a real portfolio, the user can replace this div with:
                 <img src="/profile.jpg" alt="Krunali" className="w-full h-full object-cover" /> 
               */}
                            <div className="w-full h-full bg-slate-800/50 flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:scale-110 transition-transform duration-700"></div>
                                <div className="text-6xl font-bold text-white/10 select-none">KS</div>
                            </div>
                        </div>

                        {/* Floating badges */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                            className="absolute -top-6 -right-6 glass-panel p-4 rounded-xl shadow-2xl shadow-primary/20"
                        >
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Status</div>
                            <div className="text-sm font-semibold text-white flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"></span>
                                Available for work
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                            className="absolute -bottom-6 -left-6 glass-panel p-4 rounded-xl shadow-2xl shadow-secondary/20"
                        >
                            <div className="font-bold text-gradient text-xl">10+</div>
                            <div className="text-xs text-slate-400">Projects Completed</div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
            >
                <span className="text-xs text-slate-500 uppercase tracking-widest mb-2 font-medium">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
