import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Sparkles } from 'lucide-react';

const About = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const highlights = [
        {
            icon: <Code2 size={24} className="text-primary" />,
            title: "Frontend Development",
            description: "Crafting beautiful, responsive, and intuitive user interfaces using React and modern CSS frameworks."
        },
        {
            icon: <Server size={24} className="text-secondary" />,
            title: "Backend Engineering",
            description: "Building robust RESTful APIs and scalable server-side architectures with Node.js and Express."
        },
        {
            icon: <Database size={24} className="text-emerald-400" />,
            title: "Database Management",
            description: "Designing efficient schemas and managing data flow with MongoDB and SQL databases."
        },
        {
            icon: <Sparkles size={24} className="text-amber-400" />,
            title: "Problem Solving",
            description: "Tackling complex challenges with a focus on building impactful and scalable solutions."
        }
    ];

    return (
        <section id="about" className="py-24 px-6 md:px-12 relative z-10">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        About <span className="text-gradient">Me</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-semibold text-white">
                            Who is Krunali?
                        </h3>
                        <div className="space-y-4 text-slate-400 text-lg leading-relaxed">
                            <p>
                                I am a passionate <strong className="text-white font-medium">Information technology student</strong> and aspiring <strong className="text-white font-medium">Full Stack Developer</strong> with a strong focus on solving real-world problems through technology.
                            </p>
                            <p>
                                My journey in tech is driven by a deep curiosity about how systems work and how they can be optimized for better performance and user experience. I specialize in the MERN stack, building scalable and efficient applications that combine clean design with powerful functionality.
                            </p>
                            <p>
                                From creating interactive and user-friendly frontends to developing secure and robust backends, and designing well-structured databases, I approach every project with dedication, attention to detail, and a problem-solving mindset.
                            </p>
                            <p>
                                I am always eager to learn new technologies, take on challenges, and build solutions that create real impact.
                            </p>
                        </div>
                    </motion.div>

                    {/* Highlights Grid */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid sm:grid-cols-2 gap-6"
                    >
                        {highlights.map((item, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="glass-panel p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </div>
                                <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
