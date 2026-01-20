import React from 'react';
import { motion } from 'framer-motion';
import { FaDribbble, FaTwitter, FaInstagram, FaYoutube, FaGithub, FaLinkedin } from 'react-icons/fa';
import ContactForm from './ContactForm';
const ProfileCard = () => {
    return (
        <div className="lg:sticky lg:top-24 lg:w-[400px] h-fit z-10 flex flex-col gap-4 mb-20 lg:mb-0">
            {/* Profile Image & Tagline */}
            <div className="flex-1 bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 flex flex-col justify-between items-center text-center">
                <div className="flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden mb-6 bg-zinc-800 border-2 border-white/10">
                        <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1374&auto=format&fit=crop"
                            alt="Aman Kondal"
                            className="w-full h-full object-cover opacity-90"
                        />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Aman Kondal</h1>
                    <p className="text-zinc-400 text-lg leading-relaxed">
                        Software Developer specializing in backend APIs and dynamic web interfaces.
                    </p>
                </div>

                <div className="flex gap-4 mt-8 lg:mt-0 justify-center">
                    <SocialIcon Icon={FaGithub} link="https://github.com" />
                    <SocialIcon Icon={FaLinkedin} link="https://linkedin.com" />
                    <SocialIcon Icon={FaTwitter} link="#" />
                    <SocialIcon Icon={FaYoutube} link="#" />
                </div>
            </div>

            {/* Contact / Mail Card */}
            {/* Contact / Mail Card */}
            <div className="bg-white text-black rounded-2xl p-8 cursor-pointer group transition-transform hover:-translate-y-1 duration-300 text-center">
                <div className="flex justify-center items-center">
                    <span className="text-xl font-bold tracking-tight">Let's Work Together</span>
                </div>
                <div className='flex flex-col mt-2 items-center'>
                    <a href="mailto:amandavid9956@gmail.com" className="text-black/60 font-medium hover:text-black transition-colors">amandavid9956@gmail.com</a>
                    <a href="tel:9914765766" className="text-black/60 font-medium hover:text-black transition-colors">+91 9914765766</a>
                </div>
            </div>
        </div>
    );
};

const SocialIcon = ({ Icon, link }) => (
    <a href={link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300">
        <Icon />
    </a>
)


const Home = () => {
    return (
        <div className="relative min-h-screen container mx-auto px-4 pt-24 pb-20 max-w-6xl">
            <div className="flex flex-col lg:flex-row gap-12 justify-center">
                {/* Left Column (Fixed on Desktop, Stacked on Mobile) */}
                <div className="w-full lg:w-[400px] shrink-0">
                    <ProfileCard />
                </div>

                {/* Right Column (Scrollable Content) */}
                <div className="flex-1 space-y-32">

                    {/* Hero / Intro */}
                    <section className="min-h-[50vh] flex flex-col justify-center items-center text-center pt-10 lg:pt-0">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-[10vw] lg:text-[6rem] xl:text-[7rem] font-bold leading-none tracking-tighter text-white/90 mb-12"
                        >
                            SOFTWARE <br />
                            <span className="text-zinc-500">DEVELOPER</span>
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-8 w-full flex flex-col items-center"
                        >
                            <p className="text-xl lg:text-2xl text-zinc-300 leading-relaxed max-w-2xl mx-auto">
                                Passionate about building efficient, scalable backend systems and interactive web applications. Currently expanding expertise in <span className="text-white font-semibold">DevOps</span>.
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 border-t border-white/10 w-full max-w-2xl">
                                <Stat label="YEARS OF EXPERIENCE" value="+1" />
                                <Stat label="PROJECTS COMPLETED" value="+8" />
                                <Stat label="STACKS MASTERED" value="+12" />
                            </div>
                        </motion.div>
                    </section>

                    {/* Experience Section */}
                    <section id="experience">
                        <SectionLabel>EXPERIENCE</SectionLabel>
                        <div className="space-y-4 mt-8">
                            <ExperienceCard
                                role="Software Developer"
                                company="Plaxonic Technologies"
                                date="Aug 2024 - Present"
                                description="Developing RESTful APIs with Laravel/CodeIgniter, enhancing frontend with AJAX/jQuery, and optimizing performance."
                            />
                            <ExperienceCard
                                role="Software Developer Intern"
                                company="Idea Foundation"
                                date="Jan 2024 - July 2024"
                                description="Implemented APIs using Slim framework, utilized Twig templating, and collaborated with Android teams."
                            />
                        </div>
                    </section>

                    {/* Skills Section */}
                    <section id="skills">
                        <SectionLabel>SKILLS & EXPERTISE</SectionLabel>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                            <div>
                                <h3 className="text-white font-bold mb-4">Backend & Frameworks</h3>
                                <div className="flex flex-wrap gap-2">
                                    <SkillTag name="PHP" />
                                    <SkillTag name="Laravel" />
                                    <SkillTag name="CodeIgniter" />
                                    <SkillTag name="Node.js" />
                                    <SkillTag name="Express.js" />
                                    <SkillTag name="Slim" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-white font-bold mb-4">Frontend & Database</h3>
                                <div className="flex flex-wrap gap-2">
                                    <SkillTag name="JavaScript" />
                                    <SkillTag name="jQuery" />
                                    <SkillTag name="AJAX" />
                                    <SkillTag name="Twig" />
                                    <SkillTag name="MySQL" />
                                    <SkillTag name="MongoDB" />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Education Section */}
                    <section id="education">
                        <SectionLabel>EDUCATION</SectionLabel>
                        <div className="space-y-4 mt-8">
                            <ExperienceCard
                                role="B.Tech in CSE"
                                company="Punjabi University"
                                date="2021 - 2024"
                                description=""
                            />
                            <ExperienceCard
                                role="Diploma in CSE"
                                company="Thapar Polytechnic"
                                date="2018 - 2021"
                                description=""
                            />
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
};

const Stat = ({ label, value }) => (
    <div>
        <h3 className="text-3xl lg:text-4xl font-bold text-white mb-2">{value}</h3>
        <p className="text-xs font-semibold tracking-widest text-zinc-500">{label}</p>
    </div>
);

const SectionLabel = ({ children }) => (
    <h2 className="text-sm font-bold tracking-widest text-zinc-500 uppercase flex items-center gap-4">
        <span className="w-8 h-[1px] bg-zinc-700"></span>
        {children}
    </h2>
);

const ExperienceCard = ({ role, company, date, description }) => (
    <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 hover:bg-zinc-800/50 transition-colors group cursor-pointer">
        <div className="flex flex-col md:flex-row justify-between md:items-start gap-2 mb-2">
            <div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">{role}</h3>
                <p className="text-zinc-400 font-medium">{company}</p>
            </div>
            <span className="text-zinc-500 text-sm font-mono whitespace-nowrap bg-white/5 px-3 py-1 rounded-full w-fit">{date}</span>
        </div>
        {description && (
            <p className="text-zinc-400 text-sm leading-relaxed mt-4 max-w-2xl">
                {description}
            </p>
        )}
    </div>
);

const SkillTag = ({ name }) => (
    <span className="px-4 py-2 rounded-lg bg-zinc-900 border border-white/10 text-zinc-300 text-sm font-medium hover:border-white/30 hover:text-white transition-colors cursor-default">
        {name}
    </span>
);

<ContactForm />

export default Home;
