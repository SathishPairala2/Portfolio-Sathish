import { motion } from 'framer-motion';
import { Monitor, Server, Database, Cloud, ShieldCheck } from 'lucide-react';

const skillCategories = [
    {
        title: 'Frontend Development',
        icon: <Monitor className="w-8 h-8 text-accent" />,
        skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Redux', 'TypeScript', 'HTML5/CSS3']
    },
    {
        title: 'Backend Engineering',
        icon: <Server className="w-8 h-8 text-accent" />,
        skills: ['Java', 'Spring Boot', 'REST APIs', 'Microservices']
    },
    {
        title: 'Database & Storage',
        icon: <Database className="w-8 h-8 text-accent" />,
        skills: ['MySQL', 'PostgreSQL', 'MongoDB']
    },
    {
        title: 'Cloud & DevOps',
        icon: <Cloud className="w-8 h-8 text-accent" />,
        skills: ['AWS', 'Git/GitHub', 'CI/CD Pipelines']
    },
    {
        title: 'Security',
        icon: <ShieldCheck className="w-8 h-8 text-accent" />,
        skills: ['Authentication', 'Firebase Auth', 'RBAC', 'Authorization']
    }
];

export const SkillsGalaxy = () => {
    return (
        <section id="skills" className="py-12 relative bg-bg-dark border-t border-white/5">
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
                                <span className="text-accent text-sm md:text-base font-mono mt-1">02</span> Technical Arsenal
                            </h2>
                            <div className="h-[1px] bg-white/10 flex-grow mt-2"></div>
                        </div>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-[#111111] border border-white/5 p-8 rounded-2xl relative group overflow-hidden"
                        >
                            {/* Top Red Glow on Hover */}
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-16 bg-accent/20 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                            <div className="mb-6 w-12 h-12 bg-[#2a0e12] border border-accent/20 rounded-xl flex items-center justify-center text-accent group-hover:bg-[#3d1419] transition-colors duration-300">
                                {category.icon}
                            </div>
                            <h3 className="text-lg font-bold text-white mb-5">
                                {category.title}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, sIndex) => (
                                    <span
                                        key={sIndex}
                                        className="px-3 py-1 bg-[#1a1a1a] text-[#8f8f8f] text-xs font-medium rounded-full border border-white/5 transition-colors group-hover:border-white/10 group-hover:text-[#a0a0a0]"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
