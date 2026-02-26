import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, BrainCircuit, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Home = () => {
    const { t } = useTranslation();

    return (
        <div className="container">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <span className="animate-float" style={{
                            background: 'rgba(16, 185, 129, 0.2)',
                            backdropFilter: 'blur(8px)',
                            color: 'var(--accent-light)',
                            padding: '12px 28px',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.85rem',
                            fontWeight: '800',
                            marginBottom: '32px',
                            display: 'inline-block',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            border: '1px solid rgba(16, 185, 129, 0.3)',
                            boxShadow: '0 0 20px rgba(16, 185, 129, 0.1)'
                        }}>
                            {t('home.missionBadge')}
                        </span>
                        <h1 style={{ color: 'white', textShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                            {t('home.heroTitle').split(' ').slice(0, 2).join(' ')} <br />
                            <span style={{
                                background: 'linear-gradient(135deg, var(--accent-light), #fff)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                filter: 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.3))'
                            }}>
                                {t('home.heroTitle').split(' ').slice(2).join(' ')}
                            </span>
                        </h1>
                        <p style={{ color: 'rgba(255,255,255,0.8)', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                            {t('home.heroSubtitle')}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
                            <Link to="/analysis" className="btn-primary pulse-primary">
                                {t('home.getStarted')} <ArrowRight size={20} />
                            </Link>
                            <Link to="/about" className="glass" style={{
                                padding: '1.2rem 3rem',
                                borderRadius: 'var(--radius-full)',
                                fontWeight: '700',
                                color: 'white',
                                border: '1px solid rgba(255,255,255,0.2)',
                                textDecoration: 'none',
                                display: 'flex',
                                alignItems: 'center',
                                background: 'rgba(255,255,255,0.1)'
                            }}>
                                {t('home.learnMore')}
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Services Preview Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="section-title" style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '3rem' }}>{t('services.title')}</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>{t('services.subtitle')}</p>
                </div>
                <div className="grid-3">
                    <motion.div
                        whileHover={{ y: -12 }}
                        className="card glass"
                    >
                        <div style={{ color: 'var(--accent)', marginBottom: '24px' }}>
                            <Zap size={48} strokeWidth={1.5} />
                        </div>
                        <h3 style={{ marginBottom: '16px', fontSize: '1.5rem' }}>{t('home.premiumTitle')}</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>{t('home.heroSubtitle').split('.')[0]}.</p>
                        <Link to="/analysis" style={{ color: 'var(--accent)', fontWeight: '800', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {t('home.getStarted')} <ArrowRight size={18} />
                        </Link>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -12 }}
                        className="card glass"
                    >
                        <div style={{ color: 'var(--secondary)', marginBottom: '24px' }}>
                            <ShieldCheck size={48} strokeWidth={1.5} />
                        </div>
                        <h3 style={{ marginBottom: '16px', fontSize: '1.5rem' }}>{t('home.secureLabTests')}</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>{t('home.secureLabTestsDesc')}</p>
                        <Link to="/lab-tests" style={{ color: 'var(--accent)', fontWeight: '800', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {t('services.viewMore')} <ArrowRight size={18} />
                        </Link>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -12 }}
                        className="card glass"
                    >
                        <div style={{ color: 'var(--accent-dark)', marginBottom: '24px' }}>
                            <BrainCircuit size={48} strokeWidth={1.5} />
                        </div>
                        <h3 style={{ marginBottom: '16px', fontSize: '1.5rem' }}>{t('home.expertLogic')}</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>{t('home.expertLogicDesc')}</p>
                        <Link to="/consultation" style={{ color: 'var(--accent)', fontWeight: '800', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {t('home.learnMore')} <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Team Section */}
            <section id="team" style={{ padding: '120px 0', textAlign: 'center' }}>
                <div className="section-title">
                    <h2>{t('home.teamTitle')}</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto 60px', fontSize: '1.2rem', color: 'var(--text-muted)' }}>{t('home.teamSubtitle')}</p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap' }}>
                    {['Hari Preeth'].map((name) => (
                        <motion.div
                            key={name}
                            whileHover={{ y: -12 }}
                            className="card"
                            style={{ padding: '60px 40px', minWidth: '340px' }}
                        >
                            <div style={{ width: '100px', height: '100px', background: 'var(--background-alt)', borderRadius: '32px', margin: '0 auto 28px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)' }}>
                                <span style={{ fontSize: '2.5rem' }}>👤</span>
                            </div>
                            <h3 style={{ marginBottom: '12px', fontSize: '1.8rem', color: 'var(--primary)' }}>{name}</h3>
                            <p style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--accent)', marginBottom: '8px' }}>Project Lead & Developer</p>
                            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>Expert in AI & Web Architecture</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" style={{ padding: '100px 0', background: 'var(--background)' }}>
                <div className="container">
                    <div className="grid-3" style={{ gap: '40px' }}>
                        <div style={{ gridColumn: 'span 1' }}>
                            <h2 style={{ marginBottom: '24px', fontSize: '2.5rem' }}>{t('home.contactTitle')}</h2>
                            <p style={{ marginBottom: '32px', color: 'var(--text-muted)' }}>
                                {t('home.contactSubtitle')}
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{ color: 'var(--accent)' }}><Mail size={24} /></div>
                                    <span style={{ fontWeight: '600' }}>240803.ad@rmkec.ac.in</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{ color: 'var(--accent)' }}><Phone size={24} /></div>
                                    <span style={{ fontWeight: '600' }}>+91 63018 65775</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{ color: 'var(--accent)' }}><MapPin size={24} /></div>
                                    <span style={{ fontWeight: '600' }}>RMK Engineering College, Chennai</span>
                                </div>
                            </div>
                        </div>

                        <div className="card" style={{ gridColumn: 'span 2', padding: '40px' }}>
                            <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div style={{ gridColumn: 'span 1' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700' }}>{t('home.formName')}</label>
                                    <input type="text" placeholder={t('home.formName')} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                                </div>
                                <div style={{ gridColumn: 'span 1' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700' }}>{t('home.formEmail')}</label>
                                    <input type="email" placeholder={t('home.formEmail')} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                                </div>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700' }}>{t('home.formMessage')}</label>
                                    <textarea placeholder={t('home.formMessage')} rows="5" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}></textarea>
                                </div>
                                <button type="button" className="btn-primary" style={{ gridColumn: 'span 2', justifyContent: 'center' }}>{t('home.formSubmit')}</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
