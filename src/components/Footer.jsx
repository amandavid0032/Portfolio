import React from 'react';
import ContactForm from './ContactForm';
import FooterProfileCard from './FooterProfileCard';

const Footer = () => {
    return (
        <footer className="py-20 lg:py-32 container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch">
                {/* Left: Footer Profile Card */}
                <FooterProfileCard />

                {/* Right: Text + Form */}
                <div className="flex-1 flex flex-col justify-center">
                    <div className="mb-12">
                        <h2 className="text-5xl md:text-7xl font-bold text-white leading-[0.9] tracking-tighter">
                            LET'S WORK <br />
                            <span className="text-zinc-700">TOGETHER</span>
                        </h2>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
