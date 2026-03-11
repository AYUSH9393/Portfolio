import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 10
            }
        },
    };

    return (
        <section id="home" className="hero-section">
            <motion.div
                className="hero-content"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.div className="status-badge" variants={itemVariants}>
                    <span className="dot"></span> Software Engineer
                </motion.div>

                <motion.h1 className="hero-title" variants={itemVariants}>
                    Building <span className="highlight">high-performance</span> systems with a focus on robust backend architecture.
                </motion.h1>

                <motion.p className="hero-subtitle" variants={itemVariants}>
                    Currently engineering scalable microservices, creating seamless APIs, and integrating AI and computer vision models.
                </motion.p>

                <motion.div className="hero-actions" variants={itemVariants}>
                    <a href="#projects" className="btn btn-primary">View Work</a>
                    <a href="https://github.com/" target="_blank" rel="noreferrer" className="btn btn-secondary">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 9 18v4"></path></svg>
                        GitHub
                    </a>
                    <a href="/Ayush_R.pdf" download="Ayush_Resume.pdf" className="btn btn-secondary btn-resume">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        Resume
                    </a>
                </motion.div>
            </motion.div>

            <motion.div
                className="hero-background"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 2, ease: "easeOut" }}
            />
        </section>
    );
};

export default Hero;
