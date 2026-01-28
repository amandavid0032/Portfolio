import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { projects } from '../data/projectsData';
import ProfileCard from './ProfileCard';
import ContactForm from './ContactForm';

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative flex flex-col bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden hover:bg-zinc-800/50 transition-all duration-500 hover:border-white/10 hover:shadow-2xl hover:-translate-y-2 mb-12"
        >
            {/* Image Section - Top */}
            <div className="w-full aspect-[16/9] overflow-hidden relative">
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                    <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                </a>

                {/* Category Badge - Overlay on Image */}
                <div className="absolute top-4 left-4 z-10">
                    <span className="bg-black/60 backdrop-blur-md text-blue-300 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/10">
                        {project.category}
                    </span>
                </div>
            </div>

            {/* Content Section - Bottom */}
            <div className="p-8 flex flex-col space-y-6">
                <div className="flex justify-between items-start gap-4">
                    <h3 className="text-3xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                        {project.title}
                    </h3>

                    {/* Numbering */}
                    <span className="text-4xl font-bold text-white/5 select-none font-mono">
                        {String(index + 1).padStart(2, '0')}
                    </span>
                </div>

                <p className="text-zinc-400 text-lg leading-relaxed line-clamp-3">
                    {project.description}
                </p>

                {/* Tech Stack */}
                {project.tech && (
                    <div className="flex flex-wrap gap-2">
                        {project.tech.map((t, i) => (
                            <span
                                key={i}
                                className="px-3 py-1 text-xs font-medium text-zinc-300 bg-white/5 rounded-full border border-white/10 group-hover:bg-white/10 transition-colors duration-300"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                )}

                <div className="pt-4 mt-auto">
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-bold tracking-wider text-white border-b border-white/30 pb-1 hover:border-blue-400 hover:text-blue-400 transition-colors group/link"
                    >
                        VIEW PROJECT
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover/link:translate-x-1 transition-transform">
                            <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    React.useEffect(() => {
        document.title = "Projects | Aman Kondal";
    }, []);

    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <section id="projects" className="relative min-h-screen container mx-auto px-4 pt-24 pb-20 max-w-6xl">
            <div className="flex flex-col lg:flex-row gap-12 justify-center">
                {/* Left Column (Fixed on Desktop, Stacked on Mobile) */}
                <div className="w-full lg:w-[400px] shrink-0">
                    <ProfileCard />
                </div>

                {/* Right Column (Scrollable Content) */}
                <div className="flex-1 space-y-12">
                    {/* Header with overlapping text effect */}
                    <div className="relative py-20 flex flex-col items-center justify-center text-center overflow-hidden">
                        <motion.div style={{ y }} className="relative z-10">
                            <h2 className="text-[8vw] md:text-[5rem] font-bold leading-none tracking-tighter text-white relative z-10">
                                Recent Projects
                            </h2>
                        </motion.div>
                    </div>

                    <div className="max-w-7xl mx-auto">
                        {projects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </div>

                    <ContactForm />
                </div>
            </div>

            {/* Decorative Gradients */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 bg-[radial-gradient(circle_at_50%_0%,_rgba(56,189,248,0.05),_transparent_40%)]" />
        </section>
    );
};

export default Projects;
