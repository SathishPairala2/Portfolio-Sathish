import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Zap, Bot, ShieldCheck } from 'lucide-react';

const experiences = [
    {
        id: 1,
        role: 'Founder & Full-Stack Developer',
        company: 'Arohan Vyoma Tech',
        type: 'Remote / Hyderabad',
        duration: 'Jan 2026 – Present',
        location: 'Hyderabad, Telangana, India',
        description: 'Building scalable web applications, custom enterprise software, and high-performance SaaS platforms. Dedicated to transforming complex ideas into powerful digital realities through modern tech stacks (React, Node.js, AI workflows).',
        highlights: [
            { icon: <Zap size={14} className="text-accent" />, text: 'High-performance SaaS Architecture' },
            { icon: <Bot size={14} className="text-accent" />, text: 'AI-assisted Development Workflows' },
            { icon: <ShieldCheck size={14} className="text-accent" />, text: 'Scalable & Secure Enterprise Solutions' }
        ]
    },
    {
        id: 2,
        role: 'Junior Java Developer',
        company: 'Wealth Zone Group AI',
        type: 'Full-time',
        duration: 'Dec 2024 - Present',
        location: 'Hyderabad · On-site',
        description: 'Working with Java and MySQL to develop robust backend microservices and data pipelines for AI-driven financial solutions.',
        highlights: [
            { icon: <Zap size={14} className="text-accent" />, text: 'Java Core & Spring Boot Development' },
            { icon: <Bot size={14} className="text-accent" />, text: 'MySQL Database Management' }
        ]
    },
    {
        id: 3,
        role: 'Full Stack Engineer',
        company: 'iConnect Tech Solutions',
        type: 'Internship',
        duration: 'Jul 2024 - Aug 2025',
        location: 'Hyderabad, Telangana, India · On-site',
        description: 'Developed a School Management Application using Angular and SQL for managing student, teacher, and administrative workflows efficiently.',
        highlights: [
            { icon: <Zap size={14} className="text-accent" />, text: 'Angular Frontend Development' },
            { icon: <ShieldCheck size={14} className="text-accent" />, text: 'SQL Database Architecture' }
        ]
    }
];

export const Experience = () => {
    return (
        <section id="experience" className="py-12 relative bg-bg-dark border-t border-white/5">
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
                                <span className="text-accent text-sm md:text-base font-mono mt-1">03</span> Experience
                            </h2>
                            <div className="h-[1px] bg-white/10 flex-grow mt-2"></div>
                        </div>
                    </motion.div>
                </div>

                <div className="flex flex-col gap-8">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="relative bg-[#111111] border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 overflow-hidden group transition-all duration-300 hover:border-accent/20"
                        >
                            {/* Scanning Shine Effect */}
                            <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent skew-x-[-25deg] pointer-events-none" />

                            {/* Bottom Right Corner Glow */}
                            <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-accent/10 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                            {/* Left Red Border Glow */}
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent shadow-[0_0_15px_rgba(230,57,70,0.5)] z-10 transition-shadow duration-300 group-hover:shadow-[0_0_25px_rgba(230,57,70,0.8)]" />

                            {/* Icon */}
                            <div className="shrink-0">
                                <div className="w-14 h-14 bg-[#2a0e12] border border-accent/20 rounded-full flex items-center justify-center text-accent">
                                    <Briefcase size={24} />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-grow">
                                <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4 mb-2">
                                    <div>
                                        <h3 className="text-xl md:text-2xl font-bold font-display text-white mb-1">
                                            {exp.role}
                                        </h3>
                                        <p className="text-[#666666] text-sm">
                                            {exp.company} <span className="mx-1">•</span> {exp.type}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-4 text-sm text-[#8f8f8f] font-medium shrink-0">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar size={14} className="text-accent" />
                                            {exp.duration}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <MapPin size={14} className="text-accent" />
                                            {exp.location}
                                        </div>
                                    </div>
                                </div>

                                <p className="text-[#a0a0a0] text-sm leading-relaxed mb-6 max-w-4xl mt-4">
                                    {exp.description}
                                </p>

                                {/* Highlights */}
                                <div className="flex flex-wrap gap-3">
                                    {exp.highlights.map((highlight, hIndex) => (
                                        <div
                                            key={hIndex}
                                            className="flex items-center gap-2 px-4 py-2 bg-white/[0.02] border border-white/5 rounded-full text-xs font-medium text-[#c0c0c0] hover:border-white/10 hover:bg-white/[0.04] transition-colors"
                                        >
                                            {highlight.icon}
                                            {highlight.text}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
