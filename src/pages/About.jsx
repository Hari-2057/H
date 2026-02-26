import React from 'react';
import { motion } from 'framer-motion';
import { Info, Target, Eye } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const About = () => {
    const { t } = useTranslation();

    return (
        <div className="container" style={{ paddingTop: '120px' }}>
            <header style={{ textAlign: 'center', marginBottom: '100px' }}>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{
                        fontSize: 'clamp(3rem, 6vw, 4.5rem)',
                        marginBottom: '24px',
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}
                >
                    {t('about.title')}
                </motion.h1>
                <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.25rem', color: 'var(--text-muted)' }}>
                    {t('about.subtitle')}
                </p>
            </header>

            <div className="grid-3" style={{ marginBottom: '120px' }}>
                <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="card">
                    <Target style={{ color: 'var(--accent)', marginBottom: '24px' }} size={40} />
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>{t('about.missionTitle')}</h3>
                    <p style={{ color: 'var(--text-muted)' }}>{t('about.missionDesc')}</p>
                </motion.div>

                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="card">
                    <Eye style={{ color: 'var(--secondary)', marginBottom: '24px' }} size={40} />
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>{t('about.visionTitle')}</h3>
                    <p style={{ color: 'var(--text-muted)' }}>{t('about.visionDesc')}</p>
                </motion.div>

                <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="card">
                    <Info style={{ color: 'var(--accent-dark)', marginBottom: '24px' }} size={40} />
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>{t('about.whoTitle')}</h3>
                    <p style={{ color: 'var(--text-muted)' }}>{t('about.whoDesc')}</p>
                </motion.div>
            </div>

            <section className="card" style={{ padding: '80px', marginBottom: '120px', background: 'var(--background-alt)' }}>
                <div style={{ maxWidth: '850px', margin: '0 auto' }}>
                    <h2 style={{ marginBottom: '40px', textAlign: 'center', fontSize: '2.5rem' }}>The Technology Behind It</h2>
                    <p style={{ fontSize: '1.15rem', marginBottom: '24px', lineHeight: '1.8', color: 'var(--text-main)', opacity: 0.9 }}>
                        Our Medical Recommendation System leverages cutting-edge AI technology to assist patients and healthcare providers in making informed decisions. By analyzing symptoms, medical history, and other relevant data, our system provides personalized health recommendations to improve patient outcomes and streamline healthcare processes.
                    </p>
                    <p style={{ fontSize: '1.15rem', lineHeight: '1.8', color: 'var(--text-main)', opacity: 0.9 }}>
                        Designed with user privacy and security in mind, we ensure that all patient data is handled with the utmost confidentiality. Our system is continually updated to incorporate the latest medical research and advancements, ensuring reliable and accurate recommendations.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default About;
