import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Thermometer, User, Calendar, Search } from 'lucide-react';

const recommendationsData = {
    fever: {
        msg: "It seems like you may have a fever. It's best to visit a general physician for an assessment and further tests.",
        meds: "Dolo 650, Crocin, Calpol, Acetaminophen, Ibuprofen.",
    },
    headache: {
        msg: "Headaches could be signs of many conditions. It is highly recommended to visit a healthcare professional for a thorough examination.",
        meds: "Dolo 650, Aspirin, Ibuprofen.",
    },
    migraine: {
        msg: "Migraines can be quite debilitating. It's best to consult a neurologist for a thorough assessment.",
        meds: "Sumatriptan, Rizatriptan.",
    },
    cold: {
        msg: "You may have a common cold.",
        meds: "Cetirizine, Chlorpheniramine, Paracetamol.",
    },
    flu: {
        msg: "You may have the flu (influenza).",
        meds: "Oseltamivir, Paracetamol.",
    },
    allergy: {
        msg: "You may be suffering from allergic rhinitis.",
        meds: "Cetirizine, Loratadine.",
    },
    asthma: {
        msg: "You may have asthma symptoms.",
        meds: "Montelukast, Theophylline.",
    },
    covid: {
        msg: "You may have COVID-19 symptoms.",
        meds: "Molnupiravir, Paracetamol.",
    },
    uti: {
        msg: "You may have a urinary tract infection (UTI).",
        meds: "Nitrofurantoin, Ciprofloxacin.",
    }
    // Simplified for demonstration, can be extended easily
};

const MedicalAnalysis = () => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: '',
        symptoms: ''
    });
    const [result, setResult] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, age, symptoms } = formData;
        const symptomsLower = symptoms.toLowerCase();

        let reportMsg = "No specific match found for those symptoms. Please consult a doctor for a detailed checkup.";
        let reportMeds = "Consult a physician.";

        if (parseInt(age) < 18) {
            reportMsg = `As ${name} is under 18, it is highly advisable to consult a pediatrician for a proper diagnosis.`;
            reportMeds = "Consult a pediatrician.";
        } else {
            for (const [key, value] of Object.entries(recommendationsData)) {
                if (symptomsLower.includes(key)) {
                    reportMsg = value.msg;
                    reportMeds = value.meds;
                    break;
                }
            }
        }

        setResult({ reportMsg, reportMeds });
    };

    return (
        <div className="container" style={{ paddingTop: '50px' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h1 style={{ marginBottom: '20px' }}>AI Medical Analysis</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Enter your details for an intelligent preliminary health check.</p>
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div className="card glass animate-in" style={{ padding: '40px', marginBottom: '40px' }}>
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                        <div style={{ gridColumn: 'span 2' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: 'var(--primary)' }}>Patient Full Name</label>
                            <div style={{ position: 'relative' }}>
                                <User style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={20} />
                                <input
                                    type="text"
                                    placeholder="e.g. John Doe"
                                    required
                                    style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px 14px 14px 48px', color: 'var(--primary)', outline: 'none' }}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: 'var(--primary)' }}>Age</label>
                            <div style={{ position: 'relative' }}>
                                <Calendar style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={20} />
                                <input
                                    type="number"
                                    placeholder="Years"
                                    required
                                    style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px 14px 14px 48px', color: 'var(--primary)', outline: 'none' }}
                                    value={formData.age}
                                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: 'var(--primary)' }}>Gender</label>
                            <select
                                required
                                style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px', color: 'var(--primary)', outline: 'none' }}
                                value={formData.gender}
                                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                            >
                                <option value="" disabled>Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div style={{ gridColumn: 'span 2' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', color: 'var(--primary)' }}>Describe Symptoms</label>
                            <div style={{ position: 'relative' }}>
                                <Search style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={20} />
                                <input
                                    type="text"
                                    placeholder="e.g. Sudden headache and mild fever"
                                    required
                                    style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px 14px 14px 48px', color: 'var(--primary)', outline: 'none' }}
                                    value={formData.symptoms}
                                    onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn-primary" style={{ gridColumn: 'span 2', marginTop: '12px', cursor: 'pointer' }}>
                            Run Diagnostic Analysis
                        </button>
                    </form>
                </div>

                <AnimatePresence>
                    {result && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="card animate-in"
                            style={{ padding: '40px', borderLeft: '6px solid var(--accent)' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                                <Activity className="text-emerald-500" />
                                <h3 style={{ margin: 0, color: 'var(--primary)' }}>Analysis Result</h3>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
                                <div>
                                    <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px', color: 'var(--text-muted)' }}>Patient</p>
                                    <p style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)' }}>{formData.name}</p>
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px', color: 'var(--text-muted)' }}>Demographics</p>
                                    <p style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)' }}>{formData.age}y / {formData.gender}</p>
                                </div>
                            </div>

                            <div style={{ marginBottom: '30px' }}>
                                <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px', color: 'var(--text-muted)' }}>Analysis Findings</p>
                                <p style={{ fontSize: '1.1rem', color: 'var(--text-main)', lineHeight: '1.6' }}>{result.reportMsg}</p>
                            </div>

                            <div style={{ background: '#f0fdf4', padding: '24px', borderRadius: '16px' }}>
                                <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', tracking: '0.1em', marginBottom: '8px', color: '#10b981' }}>Recommended Support</p>
                                <p style={{ fontSize: '1.3rem', fontWeight: '800', color: '#10b981' }}>{result.reportMeds}</p>
                            </div>

                            <p style={{ marginTop: '30px', fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                                Disclaimer: This AI analysis is for informational purposes only. Always seek professional medical advice before taking any action.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default MedicalAnalysis;
