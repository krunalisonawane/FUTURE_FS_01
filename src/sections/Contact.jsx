import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin, Phone, Send, Download } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch("https://formsubmit.co/ajax/krunalisonawane17@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    _subject: "New Contact Form Submission from Portfolio",
                    _template: "box"
                })
            });

            if (response.ok) {
                setSubmitted(true);
                setFormData({ name: '', email: '', message: '' });
                // Reset success message after 5 seconds
                setTimeout(() => setSubmitted(false), 5000);
            } else {
                alert("Something went wrong. Please try again later.");
            }
        } catch (error) {
            console.error("Form submission error:", error);
            alert("Error sending message. Please try again later.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 px-6 md:px-12 relative z-10 bg-black/30 bg-gradient-to-t from-darker to-transparent">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="px-4 py-2 rounded-full glass-panel text-sm font-medium text-emerald-400 inline-block mb-4">
                        Get In Touch
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Let's <span className="text-gradient">Connect</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid lg:grid-cols-5 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-2 space-y-8"
                    >
                        <div className="glass-panel p-8 rounded-3xl h-full flex flex-col justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                                <p className="text-slate-400 mb-8 leading-relaxed">
                                    I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                                </p>

                                <div className="space-y-6">
                                    <div className="flex items-center gap-4 text-slate-300">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-500 font-medium">Email</p>
                                            <a href="mailto:krunalisonawane17@gmail.com" className="hover:text-primary transition-colors">
                                                krunalisonawane17@gmail.com
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 text-slate-300">
                                        <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-500 font-medium">Location</p>
                                            <p>India</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 text-slate-300">
                                        <a href="https://www.linkedin.com/in/krunali-sonawane-a435bb34a/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 hover:scale-110 hover:bg-blue-500 hover:text-white transition-all">
                                            <Linkedin size={24} />
                                        </a>
                                        <div>
                                            <p className="text-sm text-slate-500 font-medium">LinkedIn</p>
                                            <a href="https://www.linkedin.com/in/krunali-sonawane-a435bb34a/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                                Connect with me
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 text-slate-300">
                                        <a href="https://github.com/krunalisonawane" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-slate-700/30 flex items-center justify-center text-slate-300 hover:scale-110 hover:bg-slate-700 hover:text-white transition-all">
                                            <Github size={24} />
                                        </a>
                                        <div>
                                            <p className="text-sm text-slate-500 font-medium">GitHub</p>
                                            <a href="https://github.com/krunalisonawane" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                                View my projects
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 space-y-6">
                                <a
                                    href="/resume.pdf"
                                    download
                                    className="btn-outline w-full flex items-center justify-center gap-2 group border-slate-700 text-slate-300 hover:text-white hover:border-primary hover:bg-primary/10"
                                >
                                    <Download size={20} className="group-hover:-translate-y-1 transition-transform" />
                                    Download Resume
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-3"
                    >
                        <div className="glass-panel p-8 md:p-10 rounded-3xl h-full border-t border-l border-white/5 relative overflow-hidden">
                            {/* Decorative gradient */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                            <h3 className="text-2xl font-bold text-white mb-8 relative z-10">Send Me a Message</h3>

                            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium text-slate-400">Your Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-slate-600"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium text-slate-400">Your Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-slate-600"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-slate-400">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none placeholder:text-slate-600"
                                        placeholder="Hello Krunali, I'd like to talk about..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`btn-primary w-full flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {isSubmitting ? (
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    ) : submitted ? (
                                        <>Message Sent Successfully! <span className="text-xl">🎉</span></>
                                    ) : (
                                        <>Send Message <Send size={18} /></>
                                    )}
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
