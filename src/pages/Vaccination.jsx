import React from 'react';
import { motion } from 'framer-motion';
import { Thermometer, ShieldCheck, ClipboardCheck, History } from 'lucide-react';

const Vaccination = () => {
    return (
        <div className="container" style={{ paddingTop: '120px', minHeight: '100vh' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                        width: '80px',
                        height: '80px',
                        background: 'rgba(16, 185, 129, 0.1)',
                        borderRadius: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 24px'
                    }}
                >
                    <ShieldCheck size={40} style={{ color: 'var(--accent)' }} />
                </motion.div>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Vaccination Programs</h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto' }}>
                    Seamless immunization management and automated tracking for long-term health.
                </p>
            </div>

            <div className="grid-3">
                <div className="card glass">
                    <ClipboardCheck size={32} style={{ color: 'var(--accent)', marginBottom: '20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>Smart Scheduling</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Automated appointment booking based on global vaccination schedules and your personalized health requirements.</p>
                </div>
                <div className="card glass">
                    <History size={32} style={{ color: 'var(--secondary)', marginBottom: '20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>Digital Records</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Securely store and access your digital immunization certificates verified by our healthcare partnerships.</p>
                </div>
                <div className="card glass">
                    <Thermometer size={32} style={{ color: 'var(--primary)', marginBottom: '20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>Safety Monitoring</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Real-time side-effect logging and automated medical follow-ups after every immunization session.</p>
                </div>
            </div>
        </div>
    );
};

export default Vaccination;
