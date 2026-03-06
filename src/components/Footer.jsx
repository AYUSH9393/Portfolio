import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
    return (
        <motion.footer
            id="contact"
            className="footer-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
        >
            <div className="footer-content">
                <div className="footer-top">
                    <h2 className="footer-title">Let's Connect</h2>
                    <p className="footer-subtitle">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                </div>

                <div className="contact-grid">
                    <a href="mailto:ap207789@gmail.com" className="contact-card">
                        <span className="contact-label">Drop a mail</span>
                        <span className="contact-value">ap207789@gmail.com</span>
                    </a>
                    <a href="https://linkedin.com/in/ayush-patel-95aa38255" target="_blank" rel="noreferrer" className="contact-card">
                        <span className="contact-label">LinkedIn</span>
                        <span className="contact-value">Ayush Patel</span>
                    </a>
                    <a href="#" className="contact-card">
                        <span className="contact-label">Location</span>
                        <span className="contact-value">Ahmedabad, India</span>
                    </a>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Ayush Patel. All rights reserved.</p>
                    <div className="social-links">
                        <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
                        <a href="https://linkedin.com/in/ayush-patel-95aa38255" target="_blank" rel="noreferrer">LinkedIn</a>
                    </div>
                </div>
            </div>
        </motion.footer>
    );
};

export default Footer;
