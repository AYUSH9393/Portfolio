import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [scrolled]);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-content">
                <a href="#home" className="logo">Ayush <span>Patel</span></a>

                <ul className="nav-links">
                    <li><a href="#experience">Experience</a></li>
                    <li><a href="#projects">Work</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#contact" className="btn-contact">Let's Talk</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
