import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, MessageCircle } from 'lucide-react';
import { Typewriter } from 'react-simple-typewriter';

export const Hero = () => {
    return (
        <section id="home" className="relative w-full min-h-screen overflow-hidden bg-bg-dark flex items-center">
            {/* Dark abstract glow background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px]" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-20 flex flex-col lg:flex-row items-center justify-between min-h-screen">
                {/* Left Text */}
                <div className="w-full lg:w-[50%] z-20 pt-6 pb-12 lg:py-0 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-6 flex items-center gap-3"
                    >
                        <span className="text-lg md:text-xl text-accent font-display font-medium tracking-wide">
                            // Hello, World
                        </span>
                    </motion.div>

                    <motion.h1
                        className="text-4xl md:text-6xl lg:text-[72px] font-display font-bold text-white mb-6 tracking-tight leading-[1.05] relative z-20"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Sathish Yadav<br />
                        Pairala<span className="text-accent">.</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl md:text-2xl font-display text-slate-300 mb-8 flex items-center gap-2 relative z-20 min-h-[32px]"
                    >
                        <span>I'm a</span>
                        <span className="text-accent font-bold">
                            <Typewriter
                                words={['Full-Stack Developer', 'Freelance Web Developer', 'Problem Solver']}
                                loop={true}
                                cursor
                                cursorStyle='|'
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={1500}
                            />
                        </span>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-sm md:text-base text-text-muted mb-8 max-w-2xl leading-relaxed font-sans relative z-20"
                    >
                        Crafting scalable web solutions & AI-driven products that drive business growth and deliver exceptional user experiences.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 relative z-20"
                    >
                        <a
                            href="#work"
                            className="px-8 py-4 bg-accent text-white font-medium rounded-md hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20 flex items-center justify-center gap-2 group"
                        >
                            View My Work <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-4 border border-white/10 text-white font-medium rounded-md hover:border-white/30 hover:bg-white/5 transition-colors flex items-center justify-center"
                        >
                            Let's Talk
                        </a>
                    </motion.div>

                    {/* Social Media Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="flex items-center gap-6 mt-12 relative z-20"
                    >
                        <a
                            href="https://github.com/Sathish-pairala"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#666666] hover:text-white hover:scale-110 transition-all duration-300"
                            aria-label="GitHub"
                        >
                            <Github size={24} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/sathish-pairala-238534354"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#666666] hover:text-[#0a66c2] hover:scale-110 transition-all duration-300"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={24} />
                        </a>
                        <a
                            href="https://wa.me/916303974785"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#666666] hover:text-[#25D366] hover:scale-110 transition-all duration-300"
                            aria-label="WhatsApp"
                        >
                            <MessageCircle size={24} />
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Right Image & Animation (Absolutely positioned to fill right half) */}
            <div className="absolute right-0 bottom-0 top-0 w-full lg:w-[50%] flex items-end justify-center lg:justify-end pointer-events-none overflow-hidden z-0">

                {/* Strong gradient overlays on all 4 edges to absorb the grey photo background */}
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-bg-dark to-transparent z-20 pointer-events-none" />
                <div className="absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-bg-dark to-transparent z-20 pointer-events-none hidden lg:block" />
                <div className="absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-bg-dark to-transparent z-20 pointer-events-none" />
                <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-bg-dark to-transparent z-20 pointer-events-none" />

                {/* User's Photograph - original unmodified photo */}
                <motion.img
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
                    src="/profile.jpg"
                    alt="Akshar Naveen Theja Rambha"
                    className="relative z-10 w-full h-full min-h-full object-cover object-top select-none grayscale opacity-70 brightness-75 hover:grayscale-0 hover:opacity-100 hover:brightness-100 transition-all duration-700 pointer-events-auto cursor-none"
                />
            </div>

            {/* Vertical Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="hidden lg:flex absolute right-12 bottom-12 flex-col items-center gap-4 z-10"
            >
                <div className="flex flex-col items-center text-[10px] text-slate-500 uppercase tracking-widest font-mono select-none">
                    {"SCROLL".split("").map((char, i) => (
                        <span key={i} className="leading-none mb-1">{char}</span>
                    ))}
                </div>
                <div className="w-[1px] h-24 bg-white/10 relative overflow-hidden">
                    <motion.div
                        animate={{
                            y: ["-100%", "100%"],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute top-0 left-0 w-full h-[40px] bg-gradient-to-b from-transparent via-accent to-transparent"
                    />
                </div>
            </motion.div>
        </section >
    );
};
