import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, MapPin, Zap, Siren } from 'lucide-react';

const Emergency = () => {
    return (
        <div className="container" style={{ paddingTop: '120px', minHeight: '100vh' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                        width: '80px',
                        height: '80px',
                        background: 'rgba(239, 68, 68, 0.1)',
                        borderRadius: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 24px'
                    }}
                >
                    <Siren size={40} style={{ color: '#ef4444' }} />
                </motion.div>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Emergency Support</h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto' }}>
                    Rapid response healthcare assistance when every second counts.
                </p>
            </div>

            <div className="grid-3">
                <div className="card glass" style={{ borderLeft: '8px solid #ef4444' }}>
                    <PhoneCall size={32} style={{ color: '#ef4444', marginBottom: '20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>One-Touch SOS</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Instantly alert your emergency contacts and local medical services with a single tap on your device dashboard.</p>
                </div>
                <div className="card glass" style={{ borderLeft: '8px solid #ef4444' }}>
                    <MapPin size={32} style={{ color: '#ef4444', marginBottom: '20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>Ambulance Tracking</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Real-time GPS tracking of dispatched emergency vehicles to your precise location using our rapid response network.</p>
                </div>
                <div className="card glass" style={{ borderLeft: '8px solid #ef4444' }}>
                    <Zap size={32} style={{ color: '#ef4444', marginBottom: '20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>First-Response AI</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Immediate life-saving instructions powered by AI while emergency services are en route to your location.</p>
                </div>
            </div>
        </div>
    );
};

export default Emergency;
