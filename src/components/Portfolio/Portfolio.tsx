import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        id: 'act-travel',
        title: 'ACT Travel Company',
        description: 'A comprehensive travel booking and management platform with intelligent routing and dynamic pricing. Built to handle high-concurrency traffic with seamless user experiences.',
        tech: ['React.js', 'Spring Boot', 'MySQL', 'AWS'],
        liveLink: 'https://acttravelcompany.online',
        githubLink: '#',
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop', // Example placeholder
    },
    {
        id: 'ganesh-rest',
        title: 'Ganesh Rest House',
        description: 'Modern hospitality management system featuring real-time room availability, automated billing, and an intuitive guest booking interface.',
        tech: ['Next.js', 'Tailwind', 'Node.js', 'PostgreSQL'],
        liveLink: 'https://ganeshresthouse.online',
        githubLink: '#',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: 'wzg-ai',
        title: 'WZG AI Exam Platform',
        description: 'An AI-driven online examination platform that utilizes machine learning for automated grading, proctoring, and personalized learning paths.',
        tech: ['React.js', 'Python/Django', 'TensorFlow', 'Redis'],
        liveLink: 'https://wzgaiexam.online',
        githubLink: '#',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop',
    }
];

export const Portfolio = () => {
    return (
        <section id="work" className="py-12 relative bg-bg-dark border-t border-white/5">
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
                                <span className="text-accent text-sm md:text-base font-mono mt-1">05</span> Featured Projects
                            </h2>
                            <div className="h-[1px] bg-white/10 flex-grow mt-2"></div>
                        </div>
                    </motion.div>
                </div>

                <div className="flex flex-col gap-20">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20`}
                        >
                            {/* Project Image */}
                            <div className="w-full lg:w-[55%] relative group">
                                <div className="absolute inset-0 bg-accent/10 rounded-xl blur-xl group-hover:bg-accent/20 transition-colors duration-500" />
                                <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/10 z-10">
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                                    />
                                </div>
                            </div>

                            {/* Project Info */}
                            <div className={`w-full lg:w-[45%] flex flex-col ${index % 2 === 0 ? 'lg:items-start lg:text-left' : 'lg:items-end lg:text-right'}`}>
                                <h3 className="text-2xl font-display font-bold text-white mb-4 hover:text-accent transition-colors">
                                    {project.title}
                                </h3>

                                <div className="bg-white/[0.03] border border-white/5 p-6 rounded-xl mb-6 relative z-20 hover:border-accent/30 transition-colors shadow-2xl">
                                    <p className="text-text-muted text-sm leading-relaxed text-left">
                                        {project.description}
                                    </p>
                                </div>

                                <ul className={`flex flex-wrap gap-2 mb-8 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                                    {project.tech.map((t, i) => (
                                        <li key={i} className="px-3 py-1 rounded-md bg-accent/10 text-accent text-sm font-medium border border-accent/20">
                                            {t}
                                        </li>
                                    ))}
                                </ul>

                                <div className={`flex items-center gap-6 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                                    <a
                                        href={project.liveLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-white hover:text-accent transition-colors font-medium group"
                                    >
                                        <ExternalLink size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        Live View
                                    </a>
                                    <a
                                        href={project.githubLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                                    >
                                        <Github size={20} />
                                        Code
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
