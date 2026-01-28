import React from 'react';
import { motion } from 'framer-motion';
import ProfileCard from './ProfileCard';
import ContactForm from './ContactForm';

const ExperienceCard = ({ role, company, date, description, skills }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-8 rounded-2xl bg-zinc-900/50 border border-white/5 hover:bg-zinc-800/50 transition-all group hover:border-white/10"
    >
        <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-6">
            <div>
                <h3 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">{role}</h3>
                <p className="text-zinc-400 font-medium text-lg">{company}</p>
            </div>
            <span className="text-zinc-500 text-sm font-mono whitespace-nowrap bg-white/5 px-4 py-2 rounded-full w-fit border border-white/5">{date}</span>
        </div>

        {description && (
            <div className="text-zinc-400 text-base leading-relaxed mb-6 max-w-3xl">
                {Array.isArray(description) ? (
                    <ul className="list-disc list-outside ml-4 space-y-2">
                        {description.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                ) : (
                    <p>{description}</p>
                )}
            </div>
        )}

        {skills && (
            <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                    <span key={index} className="px-3 py-1 text-xs font-medium text-blue-200 bg-blue-500/10 rounded-full border border-blue-500/20">
                        {skill}
                    </span>
                ))}
            </div>
        )}
    </motion.div>
);

const Experience = () => {
    React.useEffect(() => {
        document.title = "Experience | Aman Kondal";
    }, []);

    const experiences = [
        {
            role: "Software Developer",
            company: "Plaxonic Technologies",
            date: "Aug 2024 - Present",
            description: "Developing RESTful APIs with Laravel/CodeIgniter, enhancing frontend with AJAX/jQuery, and optimizing performance. Expanded role to include full-stack development with React, Node.js, and MongoDB, along with DevOps responsibilities.",
            skills: ["React", "Node.js", "MongoDB", "DevOps", "Laravel", "CodeIgniter", "MySQL", "jQuery", "REST APIs"]
        },
        {
            role: "Software Developer Intern",
            company: "Idea Foundation",
            date: "Jan 2024 - July 2024",
            description: "Implemented APIs using Slim framework, utilized Twig templating, and collaborated with Android teams. Gained hands-on experience in full-stack development and agile methodologies.",
            skills: ["Slim Framework", "Twig", "PHP", "Android Integration"]
        }
    ];



    return (
        <section className="relative min-h-screen container mx-auto px-4 pt-24 pb-20 max-w-6xl">
            <div className="flex flex-col lg:flex-row gap-12 justify-center">
                {/* Left Column (Fixed on Desktop, Stacked on Mobile) */}
                <div className="w-full lg:w-[400px] shrink-0">
                    <ProfileCard />
                </div>

                {/* Right Column (Scrollable Content) */}
                <div className="flex-1 space-y-20">
                    <div className="flex flex-col items-center justify-center text-center mt-20 mb-12">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-bold text-white relative z-10"
                        >
                            Career & Education
                        </motion.h2>
                    </div>

                    <div className="space-y-20">
                        {/* Work Experience */}
                        <div>
                            <div className="flex items-center gap-4 mb-8">
                                <span className="w-8 h-[1px] bg-zinc-700"></span>
                                <h3 className="text-sm font-bold tracking-widest text-zinc-500 uppercase">Professional Experience</h3>
                            </div>
                            <div className="space-y-6">
                                {experiences.map((exp, index) => (
                                    <ExperienceCard key={index} {...exp} />
                                ))}
                            </div>
                        </div>
                    </div>

                    <ContactForm />
                </div>
            </div>
            {/* Decorative Gradients */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 bg-[radial-gradient(circle_at_80%_20%,_rgba(56,189,248,0.05),_transparent_40%)]" />
        </section>
    );
};

export default Experience;
