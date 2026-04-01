import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
    const skillCategories = [
        {
            title: "Frontend Development",
            color: "from-blue-400 to-blue-600",
            skills: [
                { name: "HTML & CSS", level: 90 },
                { name: "JavaScript", level: 85 },
                { name: "React.js", level: 85 },
            ]
        },
        {
            title: "Backend Development",
            color: "from-green-400 to-green-600",
            skills: [
                { name: "Node.js", level: 80 },
                { name: "Express.js", level: 80 },
                { name: "C Language(Basic)", level: 70 },
                { name: "Java (Basic)", level: 65 },
            ]
        },
        {
            title: "Database & Others",
            color: "from-purple-400 to-purple-600",
            skills: [
                { name: "MongoDB", level: 85 },
                { name: "SQL & DBMS", level: 80 },
                { name: "Networking Fundamentals", level: 75 },
            ]
        }
    ];

    return (
        <section id="skills" className="py-24 px-6 md:px-12 relative z-10 bg-black/20">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="px-4 py-2 rounded-full glass-panel text-sm font-medium text-secondary inline-block mb-4">
                        My Expertise
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Technical <span className="text-gradient">Skills</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {skillCategories.map((category, catIdx) => (
                        <motion.div
                            key={catIdx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: catIdx * 0.2 }}
                            className="glass-panel p-8 rounded-3xl"
                        >
                            <h3 className="text-xl font-bold text-white mb-8 border-b border-white/10 pb-4">
                                {category.title}
                            </h3>

                            <div className="space-y-6">
                                {category.skills.map((skill, idx) => (
                                    <div key={idx} className="group">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-slate-300 font-medium group-hover:text-white transition-colors">
                                                {skill.name}
                                            </span>
                                            <span className="text-sm text-slate-500 font-bold">
                                                {skill.level}%
                                            </span>
                                        </div>

                                        {/* Progress Bar Track */}
                                        <div className="h-3 w-full bg-slate-800/50 rounded-full overflow-hidden shadow-inner">
                                            {/* Progress Bar Fill */}
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.3 + (idx * 0.1), ease: "easeOut" }}
                                                className={`h-full rounded-full bg-gradient-to-r ${category.color} relative`}
                                            >
                                                {/* Shimmer effect */}
                                                <div className="absolute inset-0 bg-white/20 w-1/3 blur-[2px] -translate-x-full animate-[shimmer_2s_infinite]"></div>
                                            </motion.div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
