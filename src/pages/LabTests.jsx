import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, ShieldCheck, Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const LabTests = () => {
    const { t } = useTranslation();
    const [selectedCategory, setSelectedCategory] = React.useState('All');

    const categories = ['All', 'Essential', 'Metabolic', 'Organ', 'Hormonal', 'Diagnostic'];

    const tests = [
        { title: "Complete Blood Count", tag: "Essential", desc: "Full blood profile evaluating Red Cells, White Cells, and Platelets." },
        { title: "HbA1c / Blood Sugar", tag: "Metabolic", desc: "Long-term and fasting glucose monitoring for metabolic health." },
        { title: "Liver Function Test", tag: "Organ", desc: "Comprehensive screening of liver enzymes, proteins, and bilirubin." },
        { title: "Kidney Function Test", tag: "Organ", desc: "Kidney efficiency analysis via urea, creatinine, and electrolyte levels." },
        { title: "Thyroid Profile (T3, T4)", tag: "Hormonal", desc: "Sensitive diagnosis of hyper/hypothyroidism and related imbalances." },
        { title: "Lipid Profile", tag: "Metabolic", desc: "Heart health screening for cholesterol, HDL, LDL, and triglycerides." },
        { title: "Vitamin D / B12 Panel", tag: "Diagnostic", desc: "Vitalic nutrient level check for bone health and immune resilience." },
        { title: "Advanced Urine Analysis", tag: "Diagnostic", desc: "Microscopic exam to detect infections, kidney disease, or diabetes." }
    ];

    const filteredTests = selectedCategory === 'All'
        ? tests
        : tests.filter(test => test.tag === selectedCategory);

    return (
        <div className="container" style={{
            paddingTop: '120px',
            minHeight: '100vh',
            background: 'radial-gradient(circle at 10% 20%, rgba(16, 185, 129, 0.05) 0%, transparent 50%)'
        }}>
            <header style={{ textAlign: 'center', marginBottom: '80px' }}>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        fontSize: '3.5rem',
                        marginBottom: '20px',
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}
                >
                    {t('lab.title')}
                </motion.h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    {t('lab.desc')}
                </p>
            </header>

            {/* Category Filter */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '12px',
                flexWrap: 'wrap',
                marginBottom: '60px'
            }}>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        style={{
                            padding: '12px 24px',
                            borderRadius: 'var(--radius-full)',
                            border: '1px solid',
                            borderColor: selectedCategory === cat ? 'var(--accent)' : 'rgba(15,23,42,0.1)',
                            background: selectedCategory === cat ? 'var(--accent)' : 'white',
                            color: selectedCategory === cat ? 'white' : 'var(--text-muted)',
                            fontWeight: '700',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: selectedCategory === cat ? '0 10px 15px rgba(16, 185, 129, 0.2)' : 'none'
                        }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid-3">
                {filteredTests.map((test, index) => (
                    <motion.div
                        layout
                        key={test.title}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="card glass"
                        style={{ padding: '40px', display: 'flex', flexDirection: 'column', height: '100%' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'flex-start' }}>
                            <div style={{ width: '50px', height: '50px', background: 'rgba(16,185,129,0.1)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <FlaskConical style={{ color: 'var(--accent)' }} size={24} />
                            </div>
                            <span style={{
                                fontSize: '0.75rem',
                                background: 'var(--background-alt)',
                                color: 'var(--text-muted)',
                                padding: '6px 14px',
                                borderRadius: 'var(--radius-full)',
                                fontWeight: '800',
                                textTransform: 'uppercase'
                            }}>
                                {test.tag}
                            </span>
                        </div>

                        <h3 style={{ marginBottom: '12px', fontSize: '1.5rem' }}>{test.title}</h3>
                        <p style={{ fontSize: '1rem', color: 'var(--text-muted)', flexGrow: 1, marginBottom: '24px' }}>{test.desc}</p>

                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px',
                            padding: '16px',
                            background: 'var(--background-alt)',
                            borderRadius: '16px'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <ShieldCheck size={18} style={{ color: 'var(--accent)' }} />
                                <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{t('lab.certified')}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Activity size={18} style={{ color: 'var(--secondary)' }} />
                                <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{t('lab.digitalDelivery')}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default LabTests;
