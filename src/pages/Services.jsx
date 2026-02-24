import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, FileText, FlaskConical, Lock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
    const services = [
        {
            icon: <Stethoscope size={32} />,
            title: "Symptom Analysis",
            desc: "Advanced AI algorithms analyze symptoms to provide tailored medical advice and suggest possible treatments."
        },
        {
            icon: <FileText size={32} />,
            title: "Health Reports",
            desc: "Generate comprehensive health reports based on medical history, lifestyle, and diagnostic tests."
        },
        {
            icon: <FlaskConical size={32} />,
            title: "Lab Test Recommendations",
            desc: "Get suggestions for necessary lab tests based on symptoms and past medical history.",
            link: "/lab-tests"
        },
        {
            icon: <Lock size={32} />,
            title: "Data Privacy",
            desc: "Your health data is encrypted and protected with the highest standards of security and privacy."
        }
    ];

    return (
        <div className="container" style={{ paddingTop: '50px' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <h1 style={{ marginBottom: '20px' }}>Comprehensive Solutions</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Precision healthcare services at your fingertips.</p>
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
