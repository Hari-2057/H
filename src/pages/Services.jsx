import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, FileText, FlaskConical, Lock, ChevronRight, Activity, ShieldCheck, Thermometer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Services = () => {
    const { t } = useTranslation();

    const services = [
        {
            icon: <Stethoscope size={32} />,
            title: t('services.expertConsultation'),
            desc: t('services.expertConsultationDesc'),
            link: "/analysis"
        },
        {
            icon: <ShieldCheck size={32} />,
            title: t('services.emergencySupport'),
            desc: t('services.emergencySupportDesc'),
            link: "/emergency"
        },
        {
            icon: <Thermometer size={32} />,
            title: t('services.vaccination'),
            desc: t('services.vaccinationDesc'),
            link: "/vaccination"
        },
        {
            icon: <Lock size={32} />,
            title: t('services.security'),
            desc: t('services.securityDesc'),
            link: "/security"
        }
    ];

    return (
        <div className="container" style={{ paddingTop: '80px', minHeight: '100vh' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <h1 style={{ marginBottom: '20px' }}>{t('services.title')}</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>{t('services.subtitle')}</p>
            </div>

            <div className="grid-3">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="card glass"
                        style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                    >
                        <div style={{ color: 'var(--accent)', marginBottom: '20px' }}>{service.icon}</div>
                        <h3 style={{ marginBottom: '16px' }}>{service.title}</h3>
                        <p style={{ flexGrow: 1, marginBottom: '24px' }}>{service.desc}</p>
                        {service.link && (
                            <Link to={service.link} style={{ color: 'var(--accent)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                View More <ChevronRight size={18} />
                            </Link>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Services;
