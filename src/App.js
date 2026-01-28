import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Projects from './components/Projects';
import Footer from './components/Footer';
import Experience from './components/Experience';
import Tools from './components/Tools';

// Simple placeholder components for unused routes
const Placeholder = ({ title }) => (
    <div className="flex flex-col items-center justify-center min-h-[50vh] pt-32">
        <h1 className="text-4xl font-bold text-white mb-4">{title}</h1>
        <p className="text-zinc-400">Coming Soon</p>
    </div>
);

function AppContent() {
    const location = useLocation();

    return (
        <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
            <Navbar />

            <main className="container mx-auto px-4">
                <Routes location={location} key={location.pathname}>
                    <Route path="/" element={<Home />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/experience" element={<Experience />} />
                    <Route path="/tools" element={<Tools />} />
                    <Route path="/blog" element={<Placeholder title="Blog" />} />
                </Routes>
            </main>

            {/* Footer / Contact Section matching the design
            Only show on bottom of pages or keep global?
            Design has it at bottom of scroll. Kept global for now but wrapped for spacing.
        */}
            {/* <Footer /> */}
            <style jsx>{`
            .stroke-text {
                -webkit-text-stroke: 1px rgba(255, 255, 255, 0.5);
            }
        `}</style>
        </div>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
