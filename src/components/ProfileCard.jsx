import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import profileImage from '../assets/aman-profile.webp';

const SocialIcon = ({ Icon, link }) => (
    <a href={link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300">
        <Icon />
    </a>
)

const ProfileCard = () => {
    return (
        <div className="lg:sticky lg:top-24 lg:w-[400px] h-fit z-10 flex flex-col gap-4 mb-20 lg:mb-0">
            {/* Profile Image & Tagline */}
            <div className="flex-1 bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 flex flex-col justify-between items-center text-center">
                <div className="flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden mb-6 bg-zinc-800 border-2 border-white/10">
                        <img
                            src={profileImage}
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
                    <SocialIcon Icon={FaGithub} link="https://github.com/amandavid0032" />
                    <SocialIcon Icon={FaLinkedin} link="https://www.linkedin.com/in/aman-kondal-912153267" />
                </div>
            </div>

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

export default ProfileCard;
