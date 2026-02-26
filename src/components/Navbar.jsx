import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [langMenuOpen, setLangMenuOpen] = useState(false);
    const location = useLocation();
    const { t, i18n } = useTranslation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t('nav.home'), path: '/' },
        { name: t('nav.about'), path: '/about' },
        { name: t('nav.services'), path: '/services' },
        { name: t('nav.labTests'), path: '/lab-tests' },
    ];

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        setLangMenuOpen(false);
    };

    const languages = [
        { code: 'en', label: 'English' },
        { code: 'te', label: 'తెలుగు' },
        { code: 'ta', label: 'தமிழ்' },
        { code: 'hi', label: 'हिन्दी' },
        { code: 'kn', label: 'ಕನ್ನಡ' },
        { code: 'ml', label: 'മലയാളം' },
        { code: 'mr', label: 'मराठी' },
        { code: 'es', label: 'Español' },
        { code: 'fr', label: 'Français' }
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
                    <span className="text-2xl font-extrabold tracking-tight font-['Outfit']" style={{ color: 'var(--primary)' }}>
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

                    {/* Language Switcher */}
                    <div style={{ position: 'relative' }}>
                        <button
                            onClick={() => setLangMenuOpen(!langMenuOpen)}
                            className="nav-item"
                            style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', background: 'none', border: 'none' }}
                        >
                            <Globe size={18} /> {languages.find(l => l.code === i18n.language)?.label || 'English'}
                        </button>
                        <AnimatePresence>
                            {langMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    style={{
                                        position: 'absolute',
                                        top: '100%',
                                        right: 0,
                                        background: 'var(--background-alt)',
                                        boxShadow: 'var(--shadow-xl)',
                                        borderRadius: '12px',
                                        padding: '8px',
                                        minWidth: '150px',
                                        zIndex: 1000,
                                        border: '1px solid var(--glass-border)',
                                        backdropFilter: 'blur(20px)'
                                    }}
                                >
                                    {languages.map(lang => (
                                        <button
                                            key={lang.code}
                                            onClick={() => changeLanguage(lang.code)}
                                            style={{
                                                display: 'block',
                                                width: '100%',
                                                padding: '10px 16px',
                                                textAlign: 'left',
                                                border: 'none',
                                                background: i18n.language === lang.code ? 'var(--accent)' : 'transparent',
                                                borderRadius: '8px',
                                                cursor: 'pointer',
                                                fontSize: '0.9rem',
                                                color: i18n.language === lang.code ? 'white' : 'var(--text-main)',
                                                fontWeight: i18n.language === lang.code ? '700' : '500',
                                                transition: 'all 0.2s ease'
                                            }}
                                        >
                                            {lang.label}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <Link
                        to="/analysis"
                        className="btn-primary"
                        style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem' }}
                    >
                        {t('nav.analysis')}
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
                            background: 'var(--background-alt)',
                            padding: '24px',
                            boxShadow: 'var(--shadow-xl)',
                            zIndex: 999,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                            borderTop: '1px solid var(--glass-border)'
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
