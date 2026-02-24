import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Lab Tests', path: '/lab-tests' },
    ];

    return (
        <nav className={scrolled ? 'scrolled' : ''}>
            <div className="nav-container">
                {/* Logo */}
                <Link to="/" className="logo-link">
                    <img
                        src="/logo.jpg"
                        alt="HealthCare Logo"
                        className="logo-img"
                    />
                    <span className="text-2xl font-extrabold tracking-tight text-slate-900 font-['Outfit']">
                        Health<span className="text-emerald-500">Care</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="nav-menu">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-item ${location.pathname === link.path ? 'active' : ''}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        to="/analysis"
                        className="btn-primary"
                        style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem' }}
                    >
                        Get Analysis
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        style={{
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            width: '100%',
                            background: 'white',
                            padding: '24px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                            zIndex: 999,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px'
                        }}
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className="nav-item"
                                style={{ fontSize: '1.1rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' }}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/analysis"
                            onClick={() => setMobileMenuOpen(false)}
                            className="btn-primary"
                            style={{ textAlign: 'center', display: 'block' }}
                        >
                            Get Analysis
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
