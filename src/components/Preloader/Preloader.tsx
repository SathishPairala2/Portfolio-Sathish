import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export const Preloader = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => setIsLoading(false), 500);
                    return 100;
                }
                const increment = Math.floor(Math.random() * 15) + 1;
                return Math.min(prev + increment, 100);
            });
        }, 100);

        return () => clearInterval(interval);
    }, []);

    const glitchVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut" as any
            }
        },
        glitch: {
            x: [0, -2, 2, -2, 2, 0],
            filter: ["none", "hue-rotate(90deg)", "hue-rotate(-90deg)", "none"],
            transition: {
                duration: 0.2,
                repeat: Infinity,
                repeatType: "mirror" as const
            }
        }
    };

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="preloader"
                    initial={{ opacity: 1 }}
                    exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
                    className="fixed inset-0 z-[9999] bg-[#0a0a0a] flex flex-col items-center justify-center pointer-events-none"
                >
                    <div className="relative flex flex-col items-center w-full max-w-xs px-10">
                        <div className="overflow-hidden mb-8">
                            <motion.h1
                                variants={glitchVariants}
                                initial="hidden"
                                animate="visible"
                                className="text-4xl md:text-5xl font-display font-black text-white tracking-tighter"
                            >
                                <span className="text-accent">&lt;</span>
                                SATHISH
                                <span className="text-accent">/&gt;</span>
                            </motion.h1>
                        </div>

                        {/* Loading Bar Container */}
                        <div className="w-full h-[1px] bg-white/10 relative overflow-hidden mb-4">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.1 }}
                                className="absolute inset-y-0 left-0 bg-accent shadow-[0_0_10px_#e63946]"
                            />
                        </div>

                        {/* Percentage */}
                        <div className="flex justify-between w-full font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                            <span>Initializing</span>
                            <span className="text-accent">{progress}%</span>
                        </div>
                    </div>

                    {/* Background Noise/Grid (Subtle) */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
                </motion.div>
            )}
        </AnimatePresence>
    );
};
