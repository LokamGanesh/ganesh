import { useState, useEffect } from 'react';
import { Menu, X, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav
            style={{
                position: 'fixed',
                top: 0,
                width: '100%',
                zIndex: 1000,
                backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0)',
                backdropFilter: scrolled ? 'blur(12px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(226, 232, 240, 0.8)' : '1px solid transparent',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                padding: scrolled ? '0.5rem 0' : '1rem 0'
            }}
        >
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <a href="#" style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    color: 'var(--primary-color)',
                    letterSpacing: '-0.5px'
                }}>
                    Lokam<span style={{ fontWeight: '400' }}> Ganesh</span>
                </a>

                {/* Desktop Nav */}
                <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="desktop-menu">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            style={{
                                fontSize: '0.95rem',
                                fontWeight: '500',
                                color: 'var(--text-body)',
                                position: 'relative',
                                padding: '0.5rem 0'
                            }}
                            className="nav-link"
                        >
                            {link.name}
                            {/* Animated Underline Effect via CSS in index.css would be cleaner, but using Framer here for direct control if preferred, or just rely on the class */}
                            <motion.span
                                style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '2px',
                                    background: 'var(--accent-color)',
                                    scaleX: 0,
                                    originX: 0
                                }}
                                whileHover={{ scaleX: 1 }}
                                transition={{ duration: 0.3 }}
                            />
                        </a>
                    ))}
                    <div style={{ width: '1px', height: '24px', background: '#e2e8f0', margin: '0 0.5rem' }}></div>
                    <motion.a
                        href="https://github.com/LokamGanesh"
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: 'var(--text-body)', display: 'flex' }}
                        whileHover={{ scale: 1.1, color: '#000' }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Github size={20} />
                    </motion.a>
                </div>

                {/* Mobile Toggle */}
                <div className="mobile-menu-btn" style={{ display: 'none' }}>
                    <button onClick={() => setIsOpen(!isOpen)} style={{ background: 'none', border: 'none', color: 'var(--primary-color)' }}>
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
