import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Eye, Terminal } from 'lucide-react';

const Security = () => {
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
                    <Lock size={40} style={{ color: 'var(--accent)' }} />
                </motion.div>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Data Privacy & Security</h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto' }}>
                    Your health records are protected with military-grade encryption and decentralized storage.
                </p>
            </div>

            <div className="grid-3">
                <div className="card glass">
                    <ShieldCheck size={32} style={{ color: 'var(--accent)', marginBottom: '20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>AES-256 Encryption</h3>
                    <p style={{ color: 'var(--text-muted)' }}>All data moving to our servers is encrypted using advanced standards, making it impossible for unauthorized entities to decrypt.</p>
                </div>
                <div className="card glass">
                    <Eye size={32} style={{ color: 'var(--secondary)', marginBottom: '20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>Zero-Knowledge Proofs</h3>
                    <p style={{ color: 'var(--text-muted)' }}>We utilize zero-knowledge technology to verify your identity without ever needing to see your actual private data.</p>
                </div>
                <div className="card glass">
                    <Terminal size={32} style={{ color: 'var(--primary)', marginBottom: '20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>Decentralized Storage</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Records are fragmented and stored across multiple secure nodes to prevent a single point of failure or mass data breaches.</p>
                </div>
            </div>
        </div>
    );
};

export default Security;
