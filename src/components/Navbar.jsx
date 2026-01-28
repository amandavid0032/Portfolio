import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { FaHome, FaFolder, FaBriefcase, FaTools, FaPen } from 'react-icons/fa';

const Navbar = () => {
    const navItems = [
        { icon: FaHome, path: '/', label: 'Home' },
        { icon: FaFolder, path: '/projects', label: 'Projects' },
        { icon: FaBriefcase, path: '/experience', label: 'Experience' },
        { icon: FaTools, path: '/tools', label: 'Tools' },
        // { icon: FaPen, path: '/blog', label: 'Blog' },
    ];

    return (
        <div className="fixed top-8 left-0 right-0 z-50 flex justify-center pointer-events-none">
            <motion.nav
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-zinc-900/80 backdrop-blur-md border border-white/10 px-2 py-2 rounded-full pointer-events-auto shadow-2xl"
            >
                <ul className="flex items-center space-x-1">
                    {navItems.map((item) => (
                        <li key={item.label}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) => `
                  w-10 h-10 rounded-full flex items-center justify-center text-sm transition-all duration-300 relative group
                  ${isActive ? 'bg-white text-black' : 'text-zinc-400 hover:text-white hover:bg-white/10'}
                `}
                            >
                                <item.icon className="text-lg" />

                                {/* Tooltip */}
                                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-zinc-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
                                    {item.label}
                                </span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </motion.nav>
        </div>
    );
};

export default Navbar;
