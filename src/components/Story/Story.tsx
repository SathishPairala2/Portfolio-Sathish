import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const stats = [
    { label: 'Years Experience', value: '2+' },
    { label: 'Projects Delivered', value: '6+' },
    { label: 'Startup Founded', value: '1' },
    { label: 'Client Satisfaction', value: '100%' },
];

export const Story = () => {
    return (
        <section id="about" className="py-12 relative bg-bg-dark overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="flex flex-col md:flex-row gap-12 items-center">

                    {/* Left: Bio & Links */}
                    <div className="w-full lg:w-[55%] pr-0 lg:pr-8">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="mb-8"
                        >
                            <div className="flex items-center gap-6 mb-6">
                                <h2 className="text-xl md:text-2xl font-display font-bold text-white flex items-center gap-4 shrink-0">
                                    <span className="text-accent text-sm md:text-base font-mono mt-1">01</span> Behind the Code
                                </h2>
                                <div className="h-[1px] bg-white/10 flex-grow mt-2"></div>
                            </div>

                            <p className="text-[#a0a0a0] text-sm md:text-base leading-relaxed mb-6 font-sans">
                                I'm a <span className="text-accent font-medium">Full Stack Developer</span> based in Hyderabad, Telangana, India, and the founder of <span className="text-accent font-medium">Arohan Vyoma Tech</span>. My journey started with a deep curiosity to understand how the digital world operates, and the drive to solve real-world problems continues to fuel my passion.
                            </p>
                            <p className="text-[#a0a0a0] text-sm md:text-base leading-relaxed mb-10 font-sans">
                                From writing my first lines of code to building complex enterprise architectures, I specialize in combining robust <span className="text-accent font-medium">backend engineering</span> (Java, Spring Boot) with intuitive <span className="text-accent font-medium">frontend experiences</span> (React) to deliver scalable, high-performance web applications and SaaS products.
                            </p>

                            <div className="flex items-center gap-8">
                                <a
                                    href="#contact"
                                    className="text-accent flex items-center gap-2 font-medium hover:text-white transition-colors group"
                                >
                                    Get in Touch <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </a>
                                <a
                                    href="https://drive.google.com/file/d/1BJMEDSNwsdpyh3b1oha_6XzmvdzKYVKk/view?usp=sharing"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-accent flex items-center gap-2 font-medium hover:text-white transition-colors group"
                                >
                                    Download Resume <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Stats Grid */}
                    <div className="w-full lg:w-[45%]">
                        <div className="grid grid-cols-2 gap-3 md:gap-5">
                            {stats.map((stat, index) => {
                                // Extract any trailing + or % symbol to highlight it
                                const symbolMatch = stat.value.match(/([+%]+)$/);
                                const valueText = symbolMatch ? stat.value.replace(symbolMatch[1], '') : stat.value;
                                const symbol = symbolMatch ? symbolMatch[1] : '';

                                const isLast = index === stats.length - 1;

                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: index * 0.1 }}
                                        className="relative rounded-2xl aspect-[4/3] flex items-center justify-center p-[1px] overflow-hidden group"
                                    >
                                        {/* Spinning border background - visible only on hover */}
                                        <div className="absolute inset-[-50%] animate-[spin_4s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                            style={{
                                                background: 'conic-gradient(from 0deg, transparent 0 320deg, var(--color-accent, #ff3333) 360deg)'
                                            }}
                                        />

                                        {/* Default static border - disappears on hover */}
                                        <div className="absolute inset-0 border border-white/5 rounded-2xl z-20 pointer-events-none transition-colors duration-300 group-hover:border-transparent" />

                                        {/* Inner dark content block */}
                                        <div className="absolute inset-[1px] bg-[#111111] rounded-[15px] z-10 flex flex-col items-center justify-center p-6 text-center" />

                                        <div className="relative z-20 flex flex-col items-center">
                                            <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                                                {isLast && symbol === '%' ? (
                                                    // For client satisfaction, the % symbol is also colored in the reference
                                                    <>
                                                        <span className="text-accent text-3xl mr-1">.</span>
                                                        {valueText}<span className="text-accent">{symbol}</span>
                                                    </>
                                                ) : (
                                                    <>{valueText}<span className="text-accent">{symbol}</span></>
                                                )}
                                            </h3>
                                            <p className="text-[10px] md:text-xs text-[#666666] font-medium uppercase tracking-widest text-center mt-2">
                                                {stat.label}
                                            </p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
