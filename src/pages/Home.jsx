import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, BrainCircuit, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="container">
            {/* Hero Section */}
            <section className="hero" style={{ height: 'auto', minHeight: '80vh', borderRadius: '40px', overflow: 'hidden' }}>
                <div className="hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span style={{
                            background: 'rgba(16, 185, 129, 0.2)',
                            color: '#10b981',
                            padding: '10px 24px',
                            borderRadius: '99px',
                            fontSize: '0.9rem',
                            fontWeight: '800',
                            marginBottom: '24px',
                            display: 'inline-block',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em'
                        }}>
                            Next-Gen Medical Intelligence
                        </span>
                        <h1>
                            Advanced Healthcare <br />
                            <span style={{
                                background: 'linear-gradient(90deg, #10b981, #60a5fa)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}>
                                Powered by AI
                            </span>
                        </h1>
                        <p>
                            Experience the future of personal medicine. Our AI-driven platform provides instant medical analysis and tailored health recommendations.
                        </p>
                        <div className="flex justify-center gap-4">
                            <Link to="/analysis" className="btn-primary" style={{ padding: '1rem 2.5rem' }}>
                                Start AI Analysis <ArrowRight size={20} />
                            </Link>
                            <Link to="/about" className="glass" style={{ padding: '1rem 2.5rem', borderRadius: '99px', fontWeight: '700', color: 'var(--primary)' }}>
                                Learn More
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section style={{ padding: '80px 0' }}>
                <div className="grid-3">
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="card"
                    >
                        <div style={{ color: '#10b981', marginBottom: '20px' }}>
                            <Zap size={40} />
                        </div>
                        <h3 style={{ marginBottom: '12px' }}>Instant Results</h3>
                        <p>Get immediate medical insights based on your symptoms using our advanced neural engine.</p>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="card"
                    >
                        <div style={{ color: '#10b981', marginBottom: '20px' }}>
                            <ShieldCheck size={40} />
                        </div>
                        <h3 style={{ marginBottom: '12px' }}>Privacy First</h3>
                        <p>Your health data is encrypted and remains under your control at all times.</p>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="card"
                    >
                        <div style={{ color: '#10b981', marginBottom: '20px' }}>
                            <BrainCircuit size={40} />
                        </div>
                        <h3 style={{ marginBottom: '12px' }}>Expert Logic</h3>
                        <p>Our algorithms are trained on extensive medical databases to ensure high accuracy.</p>
                    </motion.div>
                </div>
            </section>

            {/* Team Section */}
            <section id="team" style={{ padding: '100px 0', textAlign: 'center' }}>
                <div className="section-title">
                    <h2 style={{ marginBottom: '16px', fontSize: '2.5rem' }}>Meet Our Team</h2>
                    <p style={{ marginBottom: '50px', fontSize: '1.1rem', color: 'var(--text-muted)' }}>Dedicated professionals working together for your health.</p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap' }}>
                    {['Ashmitha', 'Hari Preeth'].map((name) => (
                        <motion.div
                            key={name}
                            whileHover={{ y: -10 }}
                            className="card"
                            style={{ padding: '40px', minWidth: '300px' }}
                        >
                            <div style={{ width: '80px', height: '80px', background: 'var(--background)', borderRadius: '100px', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ fontSize: '2rem' }}>👤</span>
                            </div>
                            <h3 style={{ marginBottom: '8px', color: 'var(--primary)' }}>{name}</h3>
                            <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Project Lead & Developer</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" style={{ padding: '100px 0', background: '#f8fafc' }}>
                <div className="container">
                    <div className="grid-3" style={{ gap: '40px' }}>
                        <div style={{ gridColumn: 'span 1' }}>
                            <h2 style={{ marginBottom: '24px', fontSize: '2.5rem' }}>Contact Us</h2>
                            <p style={{ marginBottom: '32px', color: 'var(--text-muted)' }}>
                                Have questions? We're here to help. Reach out to us through any of these channels.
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
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700' }}>Name</label>
                                    <input type="text" placeholder="Your Name" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                                </div>
                                <div style={{ gridColumn: 'span 1' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700' }}>Email</label>
                                    <input type="email" placeholder="Your Email" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                                </div>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700' }}>Message</label>
                                    <textarea placeholder="Your Message" rows="5" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}></textarea>
                                </div>
                                <button type="button" className="btn-primary" style={{ gridColumn: 'span 2', justifyContent: 'center' }}>Send Message</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
