import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles, CheckCircle2 } from 'lucide-react';

const Projects = () => {
    const featuredProject = {
        title: "CivicFlow",
        subtitle: "Smart Civic Issue Management Platform",
        description: "A full stack civic issue management platform that connects citizens, organizations, volunteers, and government authorities to report and resolve civic problems efficiently.",
        features: [
            "Issue reporting with image and location",
            "Real-time status tracking",
            "Role-based dashboards (Citizen, Admin, Org, Volunteer)",
            "Smart issue assignment system",
            "Analytics dashboard and performance tracking"
        ],
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
        github: "https://github.com/krunalisonawane/civicflow",
        demo: "#"
    };

    const otherProject = {
        title: "Canteen Queue Management System",
        description: "A system designed to reduce waiting time in canteens by managing queues efficiently and improving service flow.",
        features: [
            "Queue tracking system",
            "Token or order management",
            "Reduced waiting time",
            "Better crowd handling"
        ],
        tech: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/krunalisonawane/canteen-queue",
        demo: "#"
    };

    return (
        <section id="projects" className="py-24 px-6 md:px-12 relative z-10">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="px-4 py-2 rounded-full glass-panel text-sm font-medium text-primary inline-block mb-4">
                        My Portfolio
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Featured <span className="text-gradient">Projects</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="space-y-16">
                    {/* Featured Project */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7 }}
                        className="group relative glass-panel rounded-3xl overflow-hidden border border-primary/20 shadow-2xl shadow-primary/10"
                    >
                        {/* Background Glow */}
                        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                        <div className="grid lg:grid-cols-2 gap-8 items-center">
                            {/* Project Image Area (Placeholder) */}
                            <div className="h-64 lg:h-full min-h-[400px] w-full relative bg-darker overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-primary/20 to-secondary/20 group-hover:scale-105 transition-transform duration-700 ease-out"></div>
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                                    <Sparkles size={48} className="text-primary/50 mb-4 animate-pulse" />
                                    <h3 className="text-3xl font-bold text-white/50 tracking-wider uppercase">CivicFlow</h3>
                                    <p className="text-slate-400 mt-2 max-w-sm">Application Preview Dashboard</p>
                                </div>
                                {/* Floating UI Elements Mockup */}
                                <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 glass-panel rounded-tl-xl border-white/10 shadow-2xl translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="p-4 flex gap-2 border-b border-white/5 bg-black/40">
                                        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                                    </div>
                                    <div className="p-6">
                                        <div className="w-3/4 h-4 bg-white/10 rounded mb-4"></div>
                                        <div className="w-1/2 h-4 bg-white/5 rounded mb-8"></div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="h-20 bg-primary/20 rounded border border-primary/30"></div>
                                            <div className="h-20 bg-secondary/20 rounded border border-secondary/30"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Project Details */}
                            <div className="p-8 lg:p-12 pl-8 lg:pl-0 z-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text font-bold uppercase tracking-wider text-sm flex items-center gap-2">
                                        <Sparkles size={16} className="text-primary" />
                                        Featured Project
                                    </span>
                                </div>
                                <h3 className="text-3xl font-extrabold text-white mb-2">{featuredProject.title}</h3>
                                <h4 className="text-xl text-primary font-medium mb-6">{featuredProject.subtitle}</h4>

                                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                                    {featuredProject.description}
                                </p>

                                <div className="mb-8 relative z-20">
                                    <h5 className="text-white font-semibold mb-3">Key Features:</h5>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {featuredProject.features.map((feat, idx) => (
                                            <li key={idx} className="flex items-start gap-2 text-slate-300 text-sm">
                                                <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-8 relative z-20 shadow-none">
                                    {featuredProject.tech.map((tech, idx) => (
                                        <span key={idx} className="px-3 py-1 glass-panel text-slate-300 text-sm rounded-lg font-medium">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-4 relative z-20">
                                    <a href={featuredProject.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl transition-colors font-medium backdrop-blur-md">
                                        <Github size={18} /> Code
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Project 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7 }}
                        className="group relative glass-panel rounded-3xl overflow-hidden"
                    >
                        <div className="grid lg:grid-cols-2 gap-8 items-center">

                            {/* Project Details (Left sided for alternate layout) */}
                            <div className="p-8 lg:p-12 pr-8 lg:pr-0 order-2 lg:order-1 relative z-10">
                                <h3 className="text-3xl font-extrabold text-white mb-6 group-hover:text-secondary transition-colors duration-300">{otherProject.title}</h3>

                                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                                    {otherProject.description}
                                </p>

                                <div className="mb-8 relative z-20">
                                    <h5 className="text-white font-semibold mb-3">Key Features:</h5>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {otherProject.features.map((feat, idx) => (
                                            <li key={idx} className="flex items-start gap-2 text-slate-300 text-sm">
                                                <CheckCircle2 size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-8 relative z-20">
                                    {otherProject.tech.map((tech, idx) => (
                                        <span key={idx} className="px-3 py-1 glass-panel text-slate-300 text-sm rounded-lg font-medium border-secondary/20">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-4 relative z-20">
                                    <a href={otherProject.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors group/link p-2">
                                        <Github size={20} className="group-hover/link:scale-110 transition-transform" /> Code
                                    </a>
                                </div>
                            </div>

                            {/* Project Image Area (Right) */}
                            <div className="h-64 lg:h-full min-h-[400px] w-full relative bg-darker overflow-hidden order-1 lg:order-2 border-l border-white/5">
                                <div className="absolute inset-0 bg-gradient-to-bl from-slate-900 via-secondary/10 to-transparent group-hover:scale-105 transition-transform duration-700 ease-out"></div>
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                                    <div className="w-20 h-20 rounded-full border-4 border-dashed border-secondary/30 mb-6 group-hover:rotate-180 transition-transform duration-1000 flex items-center justify-center">
                                        <div className="w-12 h-12 rounded-full border-4 border-t-secondary border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white/30 tracking-widest uppercase">Queue System</h3>
                                </div>
                            </div>

                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
