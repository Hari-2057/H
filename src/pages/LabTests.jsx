import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical } from 'lucide-react';

const LabTests = () => {
    const tests = [
        { title: "Complete Blood Count", tag: "Essential", desc: "Evaluates red cells, white cells, hemoglobin, and platelets." },
        { title: "Blood Sugar Test", tag: "Metabolic", desc: "Measures glucose levels to diagnose or monitor diabetes." },
        { title: "Liver Function Test", tag: "Organ", desc: "Assesses liver health via enzymes and proteins in the blood." },
        { title: "Kidney Function Test", tag: "Organ", desc: "Determines kidney efficiency through urea and creatinine levels." },
        { title: "Thyroid Function", tag: "Hormonal", desc: "Measures T3, T4, and TSH to diagnose thyroid disorders." },
        { title: "Lipid Profile", tag: "Cardio", desc: "Analyzes cholesterol and triglycerides for heart health." },
        { title: "Vitamin D Test", tag: "Nutrition", desc: "Checks Vitamin D levels for bone and immune health." },
        { title: "Urine Analysis", tag: "Diagnostic", desc: "Detects abnormalities indicating infections or kidney issues." }
    ];

    return (
        <div className="container" style={{ paddingTop: '50px' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <h1 style={{ marginBottom: '20px' }}>Lab Recommendations</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Advanced diagnostics for accurate health monitoring.</p>
            </div>

            <div className="grid-3">
                {tests.map((test, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="card glass"
                        style={{ padding: '30px' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'flex-start' }}>
                            <FlaskConical className="text-emerald-500" size={24} />
                            <span style={{
                                fontSize: '0.7rem',
                                background: 'rgba(16,185,129,0.1)',
                                color: '#10b981',
                                padding: '4px 10px',
                                borderRadius: '99px',
                                fontWeight: '800',
                                textTransform: 'uppercase'
                            }}>
                                {test.tag}
                            </span>
                        </div>
                        <h3 style={{ marginBottom: '12px' }}>{test.title}</h3>
                        <p style={{ fontSize: '0.95rem' }}>{test.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default LabTests;
