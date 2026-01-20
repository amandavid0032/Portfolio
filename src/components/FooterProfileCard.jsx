import React from 'react';
import { FaDribbble, FaTwitter, FaInstagram, FaYoutube, FaGithub, FaLinkedin } from 'react-icons/fa';

const FooterProfileCard = () => {
    return (
        <div className="bg-white rounded-3xl p-8 flex flex-col items-center text-center relative overflow-hidden h-full min-h-[500px] justify-between">
            {/* Decorative Dashed Line & Icon */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                {/* This would be the dashed SVG path from the reference, simplifying for now with CSS borders or similar if needed, 
                 but keeping it clean for the first pass as specific SVG paths are hard to guess. 
                 Adding the abstract orange shape behind image. */}
                <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-[#f25f4c]/10 rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10 w-full flex flex-col items-center">
                {/* Image Container with Orange BG effect */}
                <div className="relative mb-6">
                    <div className="w-48 h-64 rounded-2xl overflow-hidden bg-black relative z-10">
                        <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1374&auto=format&fit=crop"
                            alt="Aman Kondal"
                            className="w-full h-full object-cover opacity-90 grayscale hover:grayscale-0 transition-all duration-500"
                        />
                    </div>
                    {/* Orange Circle Element from design */}
                    <div className="absolute -top-4 -left-4 w-20 h-20 border-2 border-[#f25f4c] rounded-full -z-0 border-dashed"></div>
                </div>

                <h2 className="text-3xl font-extrabold text-black mb-1">Aman Kondal</h2>

                {/* Fire Icon from design */}
                <div className="my-4 w-10 h-10 bg-[#f25f4c] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#f25f4c]/30">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>
                </div>

                <p className="text-gray-500 text-lg font-medium leading-tight max-w-xs">
                    A Software Engineer who has developed countless innovative solutions.
                </p>
            </div>

            {/* Social Icons - Orange Theme */}
            <div className="flex gap-4 mt-8">
                <SocialIcon Icon={FaDribbble} />
                <SocialIcon Icon={FaTwitter} />
                <SocialIcon Icon={FaInstagram} />
                <SocialIcon Icon={FaYoutube} />
            </div>
        </div>
    );
};

const SocialIcon = ({ Icon }) => (
    <a href="#" className="w-10 h-10 rounded-full border border-[#f25f4c] flex items-center justify-center text-[#f25f4c] hover:bg-[#f25f4c] hover:text-white transition-all duration-300">
        <Icon size={18} />
    </a>
)

export default FooterProfileCard;
