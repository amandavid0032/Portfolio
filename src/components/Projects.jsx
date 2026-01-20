import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { projects } from '../data/projectsData';

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative flex flex-col lg:flex-row items-center gap-8 lg:gap-16 mb-20 lg:mb-32 cursor-pointer w-full"
        >
            {/* Image Section */}
            <div className="w-full lg:w-[55%] overflow-hidden rounded-2xl shrink-0">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                    <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
            </div>

            {/* Text Section */}
            <div className="w-full lg:w-[45%] flex flex-col space-y-4 text-center lg:text-left">
                <div className="flex flex-col">
                    <span className="text-zinc-500 text-sm font-medium tracking-widest uppercase mb-2">
                        {project.category}
                    </span>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white group-hover:text-blue-200 transition-colors duration-300">
                        {project.title}
                    </h3>
                </div>

                <p className="text-zinc-400 text-lg leading-relaxed">
                    {project.description}
                </p>

                <div className="pt-4 flex justify-center lg:justify-start">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-white border-b border-white/30 pb-1 group-hover:border-white transition-colors">
                        VIEW PROJECT
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-1 transition-transform">
                            <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <section id="projects" className="relative w-full pt-20">
            {/* Header with overlapping text effect */}
            <div className="relative py-20 md:py-32 flex flex-col items-center justify-center text-center overflow-hidden">
                <motion.div style={{ y }} className="relative z-10">
                    <h2 className="text-[12vw] md:text-[8rem] font-bold leading-none tracking-tighter text-transparent stroke-text select-none opacity-30 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
                        PROJECTS
                    </h2>
                    <h2 className="text-[8vw] md:text-[5rem] font-bold leading-none tracking-tighter text-white relative z-10 mix-blend-overlay">
                        RECENT
                    </h2>
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {projects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>

            {/* Decorative Gradients */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 bg-[radial-gradient(circle_at_50%_0%,_rgba(56,189,248,0.05),_transparent_40%)]" />
        </section>
    );
};

export default Projects;
