import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const experiences = [
    {
        role: "Software Engineer",
        company: "Arthro3dOnline | Ahmedabad, Gujarat",
        period: "May 2024 - Present",
        description: "Developed scalable backend services using Django and Flask. Built RESTful APIs with FastAPI supporting authentication, rate limiting, and validation. Implemented OpenCV pipelines for computer vision tasks and integrated machine learning models into APIs.",
    }
];

const Experience = () => {
    return (
        <section id="experience" className="section">
            <motion.h2
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
            >
                Professional Experience
            </motion.h2>

            <div className="experience-list">
                {experiences.map((exp, index) => (
                    <motion.div
                        className="glass-panel exp-card"
                        key={index}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                    >
                        <div className="exp-timeline"></div>
                        <div className="exp-content">
                            <span className="exp-period">{exp.period}</span>
                            <h3 className="exp-role">{exp.role}</h3>
                            <p className="exp-company">{exp.company}</p>
                            <p className="exp-desc">{exp.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
