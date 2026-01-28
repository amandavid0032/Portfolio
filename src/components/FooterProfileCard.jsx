import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import profileImage from '../assets/aman-profile.webp';

const SocialIcon = ({ Icon, link }) => (
    <a href={link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300">
        <Icon />
    </a>
)

const FooterProfileCard = () => {
    return (
        <div className="w-full lg:w-[400px] shrink-0">
            <div className="bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-6 bg-zinc-800 border-2 border-white/10">
                    <img
                        src={profileImage}
                        alt="Aman Kondal"
                        className="w-full h-full object-cover opacity-90"
                    />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2 tracking-tight">Aman Kondal</h3>
                <p className="text-zinc-400 text-base leading-relaxed mb-8">
                    Thank you for visiting my portfolio. <br /> Let's build something amazing together.
                </p>

                <div className="flex gap-4 justify-center">
                    <SocialIcon Icon={FaGithub} link="https://github.com/amandavid0032" />
                    <SocialIcon Icon={FaLinkedin} link="https://www.linkedin.com/in/aman-kondal-912153267" />
                </div>
            </div>
        </div>
    );
};

export default FooterProfileCard;
