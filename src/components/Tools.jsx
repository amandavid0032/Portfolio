import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaCode, FaDatabase, FaTools, FaServer } from 'react-icons/fa';
import ProfileCard from './ProfileCard';
import ContactForm from './ContactForm';

const ToolCategory = ({ title, icon: Icon, tools, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-8 hover:bg-zinc-800/50 transition-colors group relative overflow-hidden"
    >
        <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                <Icon className="text-xl" />
            </div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-2 gap-4">
            {tools.map((tool, index) => {
                const name = typeof tool === 'string' ? tool : tool.name;
                const status = typeof tool === 'string' ? 'done' : tool.status;
                const isLearning = status === 'learning';

                return (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-white/20 transition-colors">
                        <div className={`w-2 h-2 rounded-full ${isLearning ? 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.5)]' : 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]'}`}></div>
                        <span className="text-zinc-300 text-sm font-medium">{name}</span>
                        {isLearning && (
                            <span className="ml-auto text-[10px] font-bold text-yellow-500/80 bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">LEARNING</span>
                        )}
                    </div>
                );
            })}
        </div>
    </motion.div>
);

const Tools = () => {
    React.useEffect(() => {
        document.title = "Tools | Aman Kondal";
    }, []);

    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    const categories = [
        {
            title: "Languages",
            icon: FaCode,
            tools: ["JavaScript (ES6+)", "PHP", "HTML5", "CSS3", "Java", "SQL"]
        },
        {
            title: "Frameworks & Libraries",
            icon: FaServer,
            tools: ["Laravel", "CodeIgniter", "React.js", "Express.js", "Slim Framework", "Node.js", "Tailwind CSS", "jQuery"]
        },
        {
            title: "Databases & Storage",
            icon: FaDatabase,
            tools: ["MySQL", "MongoDB", "PostgreSQL", { name: "GraphQL", status: "learning" }]
        },
        {
            title: "DevOps & Tools",
            icon: FaTools,
            tools: [
                { name: "Git & GitHub", status: "done" },
                { name: "Docker", status: "done" },
                { name: "Linux", status: "done" },
                { name: "Kubernetes", status: "done" },
                { name: "GitLab CI/CD", status: "learning" },
                { name: "GitHub Actions", status: "learning" },
            ]
        }
    ];

    return (
        <div className="relative min-h-screen container mx-auto px-4 pt-24 pb-20 max-w-6xl">
            <div className="flex flex-col lg:flex-row gap-12 justify-center">
                {/* Left Column (Fixed on Desktop, Stacked on Mobile) */}
                <div className="w-full lg:w-[400px] shrink-0">
                    <ProfileCard />
                </div>

                {/* Right Column (Scrollable Content) */}
                <div className="flex-1 space-y-12">

                    {/* Header */}
                    <div className="relative py-20 flex flex-col items-center justify-center text-center overflow-hidden">
                        <motion.div style={{ y }} className="relative z-10">
                            <h2 className="text-[8vw] md:text-[5rem] font-bold leading-none tracking-tighter text-white relative z-10">
                                Tools & Skills
                            </h2>
                        </motion.div>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-zinc-400 mt-6 max-w-xl text-lg relative z-10"
                        >
                            The technologies and tools I use to bring ideas to life.
                            <br />
                            <span className="text-sm mt-2 inline-block text-zinc-500">
                                <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-2 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span> Proficient
                                <span className="inline-block w-2 h-2 rounded-full bg-yellow-500 ml-4 mr-2 shadow-[0_0_8px_rgba(234,179,8,0.5)]"></span> Learning
                            </span>
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        {categories.map((category, index) => (
                            <ToolCategory
                                key={index}
                                {...category}
                                delay={index * 0.1 + 0.3}
                            />
                        ))}
                    </div>

                    <ContactForm />
                </div>
            </div>

            {/* Decorative Gradients */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.1),_transparent_50%)]" />
        </div>
    );
};

export default Tools;
