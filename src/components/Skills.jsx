import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import './Skills.css';

const skills = [
    { name: "Python", type: "Language" },
    { name: "JavaScript", type: "Language" },
    { name: "C/C++", type: "Language" },
    { name: "SQL", type: "Language" },
    { name: "Django", type: "Framework" },
    { name: "FastAPI", type: "Framework" },
    { name: "Flask", type: "Framework" },
    { name: "MongoDB", type: "Database" },
    { name: "PostgreSQL", type: "Database" },
    { name: "Redis", type: "Database" },
    { name: "Docker", type: "DevOps" },
    { name: "CI/CD", type: "DevOps" },
    { name: "InsightFace", type: "Computer Vision" },
    { name: "YOLOv8", type: "Computer Vision" }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
        },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.9 },
    visible: {
        y: 0,
        opacity: 1,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 100,
            damping: 10
        }
    },
};

const Skills = () => {
    return (
        <section id="skills" className="section">
            <motion.h2
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
            >
                Technical Arsenal
            </motion.h2>
            <motion.p
                className="skills-subtitle"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                A diverse stack tuned for building robust data pipelines, scalable RESTful services, and real-time inference models.
            </motion.p>

            <motion.div
                className="skills-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                {skills.map((skill, index) => (
                    <motion.div variants={itemVariants} key={index}>
                        <Tilt
                            tiltMaxAngleX={15}
                            tiltMaxAngleY={15}
                            scale={1.05}
                            transitionSpeed={2000}
                            className="skill-tilt-wrapper"
                            glareEnable={true}
                            glareMaxOpacity={0.1}
                            glareColor="#10B981"
                            glarePosition="all"
                            glareBorderRadius="16px"
                        >
                            <div className="glass-panel skill-card">
                                <span className="skill-name">{skill.name}</span>
                                <span className="skill-type">{skill.type}</span>
                            </div>
                        </Tilt>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Skills;
