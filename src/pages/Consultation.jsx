import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Video, MessageSquare, Clock } from 'lucide-react';

const Consultation = () => {
    return (
        <div className="container" style={{ paddingTop: '120px', minHeight: '100vh' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                        width: '80px',
                        height: '80px',
                        background: 'rgba(99, 102, 241, 0.1)',
                        borderRadius: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 24px'
                    }}
                >
                    <Stethoscope size={40} style={{ color: 'var(--secondary)' }} />
                </motion.div>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Expert Consultation</h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto' }}>
                    Connect with world-class medical specialists from the comfort of your home.
                </p>
            </div>

            <div className="grid-3">
                <div className="card glass">
                    <Video size={32} style={{ color: 'var(--accent)', marginBottom: '20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>Video Consultations</h3>
                    <p style={{ color: 'var(--text-muted)' }}>High-definition virtual visits with top-tier physicians for detailed mapping of your symptoms and diagnosis.</p>
                </div>
                <div className="card glass">
                    <MessageSquare size={32} style={{ color: 'var(--secondary)', marginBottom: '20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>Specialist Chat</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Direct messaging access to medical experts for quick queries and treatment follow-ups whenever you need them.</p>
                </div>
                <div className="card glass">
                    <Clock size={32} style={{ color: 'var(--primary)', marginBottom: '20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>24/7 Availability</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Access medical expertise round-the-clock. Our rotation of global specialists ensures help is always just a click away.</p>
                </div>
            </div>
        </div>
    );
};

export default Consultation;
