import { motion } from 'framer-motion';
import { Globe, Layers, Server, Cloud } from 'lucide-react';

const services = [
    {
        number: '01',
        title: 'Web Development',
        description: 'Custom websites and web applications built with modern technologies, optimized for performance and user experience.',
        icon: <Globe className="w-5 h-5 text-[#e63946]" />
    },
    {
        number: '02',
        title: 'SaaS Development',
        description: 'Scalable software-as-a-service applications with subscription management, user authentication, and admin dashboards.',
        icon: <Layers className="w-5 h-5 text-[#e63946]" />
    },
    {
        number: '03',
        title: 'Backend Engineering',
        description: 'Architecting robust server-side logic, real-time data processing, and secure RESTful APIs that power modern digital experiences.',
        icon: <Server className="w-5 h-5 text-[#e63946]" />
    },
    {
        number: '04',
        title: 'Cloud & DevOps',
        description: 'Optimizing infrastructure, setting up CI/CD pipelines, and ensuring secure, cost-effective deployments on AWS and other cloud providers.',
        icon: <Cloud className="w-5 h-5 text-[#e63946]" />
    }
];

export const Services = () => {
    return (
        <section id="services" className="py-12 relative bg-bg-dark border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="mb-10">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-6 mb-2">
                            <h2 className="text-xl md:text-2xl font-display font-bold text-white flex items-center gap-4 shrink-0">
                                <span className="text-accent text-sm md:text-base font-mono mt-1">04</span> Services
                            </h2>
                            <div className="h-[1px] bg-white/10 flex-grow mt-2"></div>
                        </div>
                        <p className="text-[#8f8f8f] text-xs md:text-sm font-medium">
                            What I can build for you
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-[#111111] border border-white/5 p-6 lg:p-7 rounded-2xl relative group overflow-hidden transition-all duration-300 hover:border-accent/20"
                        >
                            {/* cardinal background number */}
                            <div className="absolute top-2 right-4 text-5xl lg:text-6xl font-display font-black text-white/[0.03] select-none pointer-events-none transition-colors duration-300 group-hover:text-accent/5">
                                {service.number}
                            </div>

                            {/* Icon box */}
                            <div className="mb-5 w-12 h-12 bg-[#2a0e12] border border-accent/20 rounded-xl flex items-center justify-center relative z-10 transition-transform duration-300 group-hover:-translate-y-1">
                                {service.icon}
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-lg lg:text-xl font-display font-bold text-white mb-2 group-hover:text-accent transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-[#a0a0a0] text-xs lg:text-sm leading-relaxed max-w-sm">
                                    {service.description}
                                </p>
                            </div>

                            {/* Bottom accent line */}
                            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent group-hover:via-accent transition-all duration-500" />

                            {/* Hover glow */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/6 h-20 bg-accent/5 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

