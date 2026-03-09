import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Github, Linkedin, Mail, Globe, MapPin, Instagram, MessageCircle, ArrowUp } from 'lucide-react';

export const ContactAI = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setFormData({ name: '', email: '', message: '' });
            alert('Message sent successfully! I will get back to you soon.');
        }, 1500);
    };

    return (
        <section id="contact" className="py-12 relative bg-bg-dark border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="mb-10">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-6">
                            <h2 className="text-xl md:text-2xl font-display font-bold text-white flex items-center gap-4 shrink-0">
                                <span className="text-accent text-sm md:text-base font-mono mt-1">06</span> Get in Touch
                            </h2>
                            <div className="h-[1px] bg-white/10 flex-grow mt-2"></div>
                        </div>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
                    {/* Contact Info */}
                    <div>
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-2xl md:text-3xl font-display font-bold text-white mb-5 leading-tight"
                        >
                            Let's Build Something <br />
                            <span className="text-accent">Amazing Together.</span>
                        </motion.h3>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-base text-text-muted mb-10 max-w-md leading-relaxed"
                        >
                            Whether you have a specific project in mind or just want to explore possibilities, I'm always open to discussing new opportunities and challenges.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="space-y-6 mb-12"
                        >
                            <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group">
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                                    <Mail size={24} />
                                </div>
                                <a href="mailto:hello@example.com" className="text-lg">pairalasathishyadav@gmail.com</a>
                            </div>
                            <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group">
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                                    <Globe size={24} />
                                </div>
                                <a href="https://arohanvyomatech.online" target="_blank" rel="noreferrer" className="text-lg">arohanvyomatech.online</a>
                            </div>
                            <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group">
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                                    <MapPin size={24} />
                                </div>
                                <span className="text-lg">Hyderabad, Telangana, India</span>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-wrap gap-4"
                        >
                            <a href="https://www.linkedin.com/in/sathish-pairala-238534354" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 text-slate-300 rounded-lg hover:bg-[#0a66c2] hover:text-white transition-all transform hover:-translate-y-1">
                                <Linkedin size={22} />
                            </a>
                            <a href="https://github.com/Sathish-pairala" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 text-slate-300 rounded-lg hover:bg-white/20 hover:text-white transition-all transform hover:-translate-y-1">
                                <Github size={22} />
                            </a>
                            <a href="https://www.instagram.com/yadav_oz?igsh=YTBmZ3BicmVrOGVz" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 text-slate-300 rounded-lg hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white transition-all transform hover:-translate-y-1">
                                <Instagram size={22} />
                            </a>
                            <a href="https://wa.me/916303974785" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 text-slate-300 rounded-lg hover:bg-[#25D366] hover:text-white transition-all transform hover:-translate-y-1">
                                <MessageCircle size={22} />
                            </a>
                            <a href="https://www.snapchat.com/add/sathishy_15?share_id=-Fnu7F4Rt2g&locale=en-US" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 text-slate-300 rounded-lg hover:bg-[#FFFC00] hover:text-black transition-all transform hover:-translate-y-1">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12.22 1.34L12.01 1.34C11.97 1.34 11.95 1.35 11.92 1.35C10.15 1.45 8.7 2.45 8.04 4.09C7.81 4.67 7.7 5.23 7.7 5.92V6.62C7.7 7.15 7.6 7.62 7.42 8.08C7.15 8.78 6.64 9.24 6.03 9.47C5.9 9.52 5.75 9.56 5.6 9.58L5.43 9.58C5.23 9.58 5.04 9.61 4.88 9.69C4.54 9.85 4.3 10.15 4.2 10.51C4.12 10.82 4.19 11.16 4.38 11.41C4.5 11.58 4.7 11.69 4.9 11.75C5.07 11.8 5.25 11.8 5.43 11.8C5.64 11.8 5.86 11.83 6.07 11.88C6.39 11.97 6.69 12.11 6.95 12.31C6.98 12.33 7.02 12.36 7.05 12.39L7.13 12.44L7.13 12.49C7.12 12.98 6.94 13.56 6.55 14.12C5.99 14.93 5.02 15.54 3.75 15.86C3.12 16.02 2.76 16.32 2.62 16.82C2.52 17.16 2.58 17.52 2.78 17.81C2.96 18.06 3.23 18.2 3.53 18.23L3.63 18.24H5.37C5.87 18.24 6.36 18.39 6.78 18.66C7 18.8 7.18 18.98 7.32 19.19C7.54 19.53 7.65 19.95 7.65 20.39C7.65 21.05 7.37 21.57 6.84 21.91C6.44 22.18 5.89 22.28 5.3 22.28L5.13 22.28C4.95 22.28 4.81 22.38 4.76 22.54C4.7 22.75 4.82 22.97 5.02 23.04C5.1 23.07 5.17 23.08 5.26 23.08L5.3 23.08C5.98 23.08 6.65 22.97 7.27 22.75C7.9 22.53 8.44 22.2 8.86 21.78C9 21.64 9.17 21.56 9.35 21.56C9.53 21.56 9.69 21.6 9.83 21.68C10.55 22.09 11.38 22.3 12.23 22.3C13.06 22.3 13.88 22.1 14.59 21.69C14.73 21.61 14.89 21.56 15.07 21.56C15.26 21.56 15.43 21.64 15.58 21.79C16 22.21 16.54 22.54 17.17 22.76C17.79 22.98 18.45 23.09 19.13 23.09L19.17 23.09C19.26 23.09 19.34 23.07 19.41 23.04C19.61 22.97 19.73 22.75 19.67 22.54C19.62 22.38 19.48 22.28 19.3 22.28L19.13 22.28C18.55 22.28 17.99 22.18 17.59 21.91C17.06 21.57 16.79 21.05 16.79 20.39C16.79 19.95 16.9 19.53 17.11 19.19C17.26 18.97 17.44 18.79 17.65 18.65C18.07 18.39 18.57 18.24 19.07 18.24H20.78C20.88 18.24 20.98 18.23 21.07 18.21C21.36 18.15 21.62 17.96 21.76 17.68C21.84 17.5 21.87 17.3 21.85 17.09C21.8 16.63 21.46 16.32 20.9 16.15C19.85 15.82 19 15.26 18.51 14.51C18.01 13.74 17.77 12.96 17.76 12.18C17.75 11.83 17.95 11.8 18.03 11.8C18.24 11.8 18.45 11.75 18.66 11.66C18.91 11.55 19.12 11.38 19.26 11.16C19.43 10.87 19.49 10.51 19.39 10.18C19.29 9.87 19.08 9.62 18.78 9.48C18.61 9.4 18.43 9.36 18.23 9.36H18.03C17.84 9.36 17.66 9.32 17.5 9.25C17.46 9.22 17.42 9.2 17.39 9.17C16.59 8.76 16.17 8.01 16.14 7.02V6.62C16.14 5.92 16.03 5.37 15.8 4.79C15.11 3 13.78 1.83 12.22 1.34Z" />
                                </svg>
                            </a>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl relative"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -z-10" />

                        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:bg-white/10 transition-all font-sans"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:bg-white/10 transition-all font-sans"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">
                                    Your Message
                                </label>
                                <textarea
                                    id="message"
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:bg-white/10 transition-all font-sans resize-none"
                                    placeholder="How can I help you?"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="mt-2 w-full flex items-center justify-center gap-2 py-4 bg-accent hover:bg-accent-hover text-white font-medium rounded-lg transition-all shadow-lg shadow-accent/20 disabled:opacity-70 disabled:cursor-not-allowed group"
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center gap-2">
                                        Sending...
                                    </span>
                                ) : (
                                    <>
                                        Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Clean Footer */}
            <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-8 border-t border-white/10 pt-8 pb-1">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col gap-2">
                        <p className="text-slate-500 text-sm font-sans">
                            Designed & Built with <span className="text-red-500">♥</span> by <span className="text-accent font-medium">Sathish Yadav Pairala</span>
                        </p>
                        <p className="text-slate-600 text-xs">
                            © {new Date().getFullYear()} Sathish Yadav Pairala. All rights reserved.
                        </p>
                    </div>

                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="p-4 bg-white/5 border border-white/10 rounded-full text-slate-400 hover:text-white hover:bg-white/10 hover:border-accent transition-all duration-300 group shadow-xl"
                        aria-label="Back to top"
                    >
                        <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </section>
    );
};
