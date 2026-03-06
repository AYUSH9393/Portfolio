import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import './Projects.css';

const projects = [
    {
        title: "Face PPE Detection",
        subtitle: "AI Industrial Safety System (2025)",
        tech: ["Python", "InsightFace", "YOLOv8", "Flask", "MongoDB"],
        link: "#"
    },
    {
        title: "GroupConnect",
        subtitle: "Collaborative Chat Architecture (2024)",
        tech: ["Python", "Redis", "Django", "PostgreSQL"],
        link: "#"
    },
    {
        title: "Recommendation System",
        subtitle: "AI Content Engine API (2023)",
        tech: ["Python", "scikit-learn", "FastAPI", "MongoDB"],
        link: "#"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="section">
            <motion.h2
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
            >
                Selected Works
            </motion.h2>
            <motion.p
                className="projects-subtitle"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                Engineering AI-powered detection systems, real-time collaboration platforms, and high-performance recommendation engines.
            </motion.p>

            <div className="grid-3">
                {projects.map((proj, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, delay: index * 0.15 }}
                    >
                        <Tilt
                            glareEnable={true}
                            glareMaxOpacity={0.15}
                            glareColor="#ffffff"
                            glarePosition="all"
                            glareBorderRadius="16px"
                            tiltMaxAngleX={8}
                            tiltMaxAngleY={8}
                            transitionSpeed={1500}
                            className="project-tilt-wrapper"
                        >
                            <a href={proj.link} className="glass-panel project-card group">
                                <div className="project-content">
                                    <h3>{proj.title}</h3>
                                    <p className="project-sub">{proj.subtitle}</p>

                                    <div className="tech-stack">
                                        {proj.tech.map((t, i) => (
                                            <span className="tech-badge" key={i}>{t}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="project-arrow">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12"></line>
                                        <polyline points="12 5 19 12 12 19"></polyline>
                                    </svg>
                                </div>
                            </a>
                        </Tilt>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
