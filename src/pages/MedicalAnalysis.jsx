import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Thermometer, User, Calendar, Search } from 'lucide-react';

const recommendationsData = {
    fever: {
        en: { msg: "It seems like you may have a fever. It's best to visit a general physician.", meds: "Dolo 650, Crocin, Calpol." },
        te: { msg: "మీకు జ్వరం ఉన్నట్లుంది. సాధారణ వైద్యుడిని సంప్రదించడం మంచిది.", meds: "డోలో 650, క్రోసిన్, కాల్పోల్." },
        ta: { msg: "உங்களுக்கு காய்ச்சல் இருப்பதாகத் தெரிகிறது. பொது மருத்துவரை அணுகவும்.", meds: "டோலோ 650, குரோசின், கால்போல்." },
        hi: { msg: "ऐसा लगता है कि आपको बुखार है। सामान्य चिकित्सक से मिलना सबसे अच्छा है।", meds: "डोलो 650, क्रोसिन, कालपोल।" }
    },
    headache: {
        en: { msg: "Headaches could be signs of many conditions. Consult a healthcare professional.", meds: "Dolo 650, Aspirin, Ibuprofen." },
        te: { msg: "తలనొప్పి అనేక కారణాల వల్ల రావచ్చు. వైద్యుడిని సంప్రదించండి.", meds: "డోలో 650, ఆస్పిరిన్, ఇబూప్రోఫెన్." },
        ta: { msg: "தலைவலி பல காரணங்களால் இருக்கலாம். மருத்துவரை அணுகவும்.", meds: "டோலோ 650, ஆஸ்பிரின், இபுபுரூஃபன்." },
        hi: { msg: "सिरदर्द कई स्थितियों का संकेत हो सकता है। स्वास्थ्य देखभाल पेशेवर से परामर्श लें।", meds: "डोलो 650, एस्पिरिन, इबुप्रोफेन।" }
    },
    cold: {
        en: { msg: "You may have a common cold.", meds: "Cetirizine, Paracetamol." },
        te: { msg: "మీకు సాదారణ జలుబు చేసి ఉండవచ్చు.", meds: "సెటిరిజైన్, పారాసెటమాల్." },
        ta: { msg: "உங்களுக்கு சளி பிடித்திருக்கலாம்.", meds: "செட்டிரிசின், பாராசிட்டமால்." },
        hi: { msg: "आपको सामान्य जुकाम हो सकता है।", meds: "सेटीरिज़िन, पैरासिटामोल।" }
    },
    cough: {
        en: { msg: "A persistent cough may indicate a respiratory infection.", meds: "Cough syrup, Guaifenesin." },
        te: { msg: "నిరంతర దగ్గు శ్వాసకోశ ఇన్ఫెక్షన్ కావచ్చు.", meds: "దగ్గు సిరప్, గ్వైఫెనెసిన్." },
        ta: { msg: "தொடர்ச்சியான இருமல் சுவாச தொற்றுநோயைக் குறிக்கலாம்.", meds: "இருமல் சிரப், குவைபெனெசின்." },
        hi: { msg: "लगातार खांसी श्वसन संक्रमण का संकेत दे सकती है।", meds: "खांसी का सिरप, गुआइफेनेसिन।" }
    },
    stomach: {
        en: { msg: "Symptoms suggest potential gastritis or digestive issues.", meds: "Antacids, Omeprazole.", severity: "Moderate", steps: ["Avoid spicy food", "Stay hydrated"] },
        te: { msg: "కడుపు నొప్పి గ్యాస్ట్రిక్ సమస్యలను సూచిస్తుంది.", meds: "యాంటాసిడ్లు, ఒమెప్రజోల్.", severity: "Moderate", steps: ["మసాలా వస్తువులు మానుకోండి", "నీరు ఎక్కువగా తాగండి"] },
        ta: { msg: "வயிற்று வலி இரைப்பை அழற்சி அல்லது செரிமான சிக்கல்களைக் குறிக்கலாம்.", meds: "ஆன்டாசிட்கள், ஓமேபிரசோல்.", severity: "Moderate", steps: ["காரமான உணவைத் தவிர்க்கவும்", "நிறைய தண்ணீர் குடிக்கவும்"] },
        hi: { msg: "लक्षण संभावित गैस्ट्राइटिस या पाचन संबंधी समस्याओं का सुझाव देते हैं।", meds: "एंटासिड, ओमेप्राज़ोल।", severity: "Moderate", steps: ["मसालेदार भोजन से बचें", "हाइड्रेटेड रहें"] }
    }
};

const uiTranslations = {
    en: {
        title: "AI Medical Analysis",
        desc: "Experience precision diagnostics powered by our advanced neural medical engine.",
        nameLabel: "Patient Full Name",
        ageLabel: "Age",
        genderLabel: "Gender",
        vitalsLabel: "Physical Vitals",
        weightLabel: "Weight (kg)",
        heightLabel: "Height (cm)",
        symptomsLabel: "Describe Symptoms",
        historyLabel: "Medical History (Optional)",
        btnLabel: "Run Comprehensive Analysis",
        resultHeading: "Diagnostic Insight",
        severityLabel: "Severity",
        vitalsSummary: "Vitals",
        bmiLabel: "BMI Score",
        findingsLabel: "Analysis Findings",
        supportLabel: "Recommended Support",
        stepsLabel: "Immediate Next Steps",
        disclaimer: "Medical Disclaimer: This AI-generated insight is based on statistical patterns and is not a clinical diagnosis."
    },
    te: {
        title: "AI వైద్య విశ్లేషణ",
        desc: "మా అధునాతన న్యూరల్ మెడికల్ ఇంజిన్ ద్వారా ఖచ్చితమైన రోగ నిర్ధారణను అనుభవించండి.",
        nameLabel: "రోగి పూర్తి పేరు",
        ageLabel: "వయస్సు",
        genderLabel: "లింగం",
        vitalsLabel: "శారీరక ఆరోగ్య కొలతలు",
        weightLabel: "బరువు (kg)",
        heightLabel: "ఎత్తు (cm)",
        symptomsLabel: "లక్షణాలను వివరించండి",
        historyLabel: "వైద్య చరిత్ర (ఐచ్ఛికం)",
        btnLabel: "పూర్తి విశ్లేషణను ప్రారంభించండి",
        resultHeading: "రోగ నిర్ధారణ సమాచారం",
        severityLabel: "తీవ్రత",
        vitalsSummary: "కొలతలు",
        bmiLabel: "BMI స్కోరు",
        findingsLabel: "విశ్లేషణ వివరాలు",
        supportLabel: "సూచించిన చికిత్స",
        stepsLabel: "వెంటనే తీసుకోవాల్సిన జాగ్రత్తలు",
        disclaimer: "మెడికల్ డిస్క్లైమర్: ఈ AI సమాచారం కేవలం గణాంక నమూనాల ఆధారంగా రూపొందించబడింది మరియు ఇది క్లినికల్ రోగ నిర్ధారణ కాదు."
    },
    ta: {
        title: "AI மருத்துவ பகுப்பாய்வு",
        desc: "எங்கள் மேம்பட்ட நரம்பியல் மருத்துவ எஞ்சின் மூலம் துல்லியமான நோயறிதலைப் பெறுங்கள்.",
        nameLabel: "நோயாளி முழு பெயர்",
        ageLabel: "வயது",
        genderLabel: "பாலினம்",
        vitalsLabel: "உடல் நலம் குறித்த தகவல்கள்",
        weightLabel: "எடை (kg)",
        heightLabel: "உயரம் (cm)",
        symptomsLabel: "அறிகுறிகளை விவரிக்கவும்",
        historyLabel: "மருத்துவ வரலாறு (விருப்பமானது)",
        btnLabel: "முழுமையான பகுப்பாய்வை இயக்கவும்",
        resultHeading: "நோயறிதல் நுண்ணறிவு",
        severityLabel: "தீவிரம்",
        vitalsSummary: "உடல் அளவீடுகள்",
        bmiLabel: "BMI மதிப்பெண்",
        findingsLabel: "பகுப்பாய்வு முடிவுகள்",
        supportLabel: "பரிந்துரைக்கப்பட்ட ஆதரவு",
        stepsLabel: "உடனடி அடுத்த கட்டங்கள்",
        disclaimer: "மருத்துவ மறுப்பு: இந்த AI-ஆல் உருவாக்கப்பட்ட தகவல் புள்ளிவிவரங்களின் அடிப்படையிலானது மற்றும் இது மருத்துவ நோயறிதல் அல்ல."
    },
    hi: {
        title: "AI चिकित्सा विश्लेषण",
        desc: "हमारे उन्नत न्यूरल मेडिकल इंजन द्वारा संचालित सटीक निदान का अनुभव करें।",
        nameLabel: "रोगी का पूरा नाम",
        ageLabel: "आयु",
        genderLabel: "लिंग",
        vitalsLabel: "शारीरिक स्वास्थ्य माप",
        weightLabel: "वजन (kg)",
        heightLabel: "ऊंचाई (cm)",
        symptomsLabel: "लक्षणों का वर्णन करें",
        historyLabel: "चिकित्सा इतिहास (वैकल्पिक)",
        btnLabel: "व्यापक विश्लेषण चलाएं",
        resultHeading: "नैदानिक अंतर्दृष्टि",
        severityLabel: "गंभीरता",
        vitalsSummary: "महत्वपूर्ण माप",
        bmiLabel: "BMI स्कोर",
        findingsLabel: "विश्लेषण निष्कर्ष",
        supportLabel: "अनुशंसित सहायता",
        stepsLabel: "तत्काल अगले कदम",
        disclaimer: "चिकित्सा अस्वीकरण: यह AI-जनित जानकारी सांख्यिकीय पैटर्न पर आधारित है और नैदानिक निदान नहीं है।"
    }
};

import { useTranslation } from 'react-i18next';

// ... (keep recommendationsData as is for specialized medical logic or move to i18n)

const MedicalAnalysis = () => {
    const { t: gt, i18n } = useTranslation();
    const selectedLang = i18n.language || 'en';

    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: '',
        weight: '',
        height: '',
        symptoms: '',
        history: ''
    });
    const [result, setResult] = useState(null);

    // Filtered translation object for form labels from global i18n or local map
    const t = uiTranslations[selectedLang] || uiTranslations['en'];

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, age, symptoms, history, weight, height } = formData;

        if (!formData.gender) {
            alert(selectedLang === 'te' ? "దయచేసి లింగాన్ని ఎంచుకోండి." : selectedLang === 'ta' ? "பாலினத்தைத் தேர்ந்தெடுக்கவும்." : "Please select a gender before proceeding.");
            return;
        }

        const symptomsLower = symptoms.toLowerCase();
        const historyLower = history.toLowerCase();

        let reportMsg = selectedLang === 'te' ? "ఈ లక్షణాలకు సరిపోయే సమాచారం దొరకలేదు." : selectedLang === 'ta' ? "பொருத்தமான தகவல்கள் எதுவும் கிடைக்கவில்லை." : "No specific match found for those symptoms.";
        let reportMeds = selectedLang === 'te' ? "వైద్యుడిని సంప్రదించండి." : selectedLang === 'ta' ? "மருத்துவரை அணுகவும்." : "Consult a physician.";
        let severity = "Unknown";
        let steps = [t.btnLabel, "Monitor health"];
        let bmi = null;

        if (weight && height) {
            const hIM = height / 100;
            bmi = (weight / (hIM * hIM)).toFixed(1);
        }

        if (parseInt(age) < 18) {
            reportMsg = selectedLang === 'te' ? `${name} వయస్సు 18 ఏళ్ల కంటే తక్కువ కాబట్టి శిశు వైద్యుడిని సంప్రదించండి.` : selectedLang === 'ta' ? `${name} 18 வயதிற்குட்பட்டவர் என்பதால் குழந்தை மருத்துவரை அணுகவும்.` : `As ${name} is under 18, consult a pediatrician.`;
            reportMeds = selectedLang === 'te' ? "శిశు వైద్యుడిని సంప్రదించండి." : "குழந்தை மருத்துவரை அணுகவும்.";
            severity = "Pediatric";
            steps = ["Contact pediatrician"];
        } else {
            for (const [key, value] of Object.entries(recommendationsData)) {
                if (symptomsLower.includes(key)) {
                    reportMsg = value[selectedLang].msg;
                    reportMeds = value[selectedLang].meds;
                    severity = value[selectedLang].severity || "Moderate";
                    steps = value[selectedLang].steps || steps;
                    break;
                }
            }
        }

        if (historyLower.includes('sugar') || historyLower.includes('diabetes')) {
            reportMsg += selectedLang === 'te' ? " మధుమేహం ఉన్నందున జాగ్రత్త అవసరం." : selectedLang === 'ta' ? " சர்க்கரை நோய் உள்ளதால் கூடுதல் கவனம் தேவை." : " Given history, special care is recommended.";
        }

        setResult({ reportMsg, reportMeds, severity, steps, bmi });

        setTimeout(() => {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }, 100);
    };

    return (
        <div className="container" style={{
            paddingTop: '120px',
            minHeight: '100vh',
            position: 'relative',
            background: 'linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)), url("https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
        }}>
            {/* Animated Background Elements */}
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, overflow: 'hidden', pointerEvents: 'none' }}>
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 20, repeat: Infinity }}
                    style={{ position: 'absolute', top: '-10%', right: '-10%', width: '50%', height: '50%', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)', borderRadius: '50%' }}
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        rotate: [90, 0, 90],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ duration: 25, repeat: Infinity }}
                    style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '60%', height: '60%', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)', borderRadius: '50%' }}
                />
            </div>

            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        marginBottom: '20px',
                        fontSize: '3.5rem',
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}
                >
                    {t.title}
                </motion.h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    {t.desc}
                </p>
            </div>

            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                <div className="card glass animate-in" style={{ padding: '50px', marginBottom: '50px' }}>
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                        <div style={{ gridColumn: 'span 2' }}>
                            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '700', color: 'var(--primary)', fontSize: '0.95rem' }}>{t.nameLabel}</label>
                            <div style={{ position: 'relative' }}>
                                <User style={{ position: 'absolute', left: '20px', top: '16px', color: 'var(--accent)' }} size={22} />
                                <input
                                    type="text"
                                    placeholder={selectedLang === 'en' ? "Enter full name..." : selectedLang === 'te' ? "పూర్తి పేరు నమోదు చేయండి..." : "முழு பெயரை உள்ளிடவும்..."}
                                    required
                                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '16px 16px 16px 56px', color: 'var(--primary)', outline: 'none', fontSize: '1rem', transition: 'all 0.3s ease' }}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '700', color: 'var(--primary)', fontSize: '0.95rem' }}>{t.ageLabel}</label>
                            <div style={{ position: 'relative' }}>
                                <Calendar style={{ position: 'absolute', left: '20px', top: '16px', color: 'var(--accent)' }} size={22} />
                                <input
                                    type="number"
                                    placeholder={selectedLang === 'en' ? "Years" : selectedLang === 'te' ? "సంవత్సరాలు" : "ஆண்டுகள்"}
                                    required
                                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '16px 16px 16px 56px', color: 'var(--primary)', outline: 'none', fontSize: '1rem' }}
                                    value={formData.age}
                                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '700', color: 'var(--primary)', fontSize: '0.95rem' }}>{t.genderLabel}</label>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                {[
                                    { id: 'Male', labels: { en: 'Male', te: 'పురుషుడు', ta: 'ஆண்', hi: 'पुरुष' } },
                                    { id: 'Female', labels: { en: 'Female', te: 'స్త్రీ', ta: 'பெண்', hi: 'स्त्री' } },
                                    { id: 'Other', labels: { en: 'Other', te: 'ఇతర', ta: 'மற்றவை', hi: 'अन्य' } }
                                ].map(g => (
                                    <button
                                        key={g.id}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, gender: g.id })}
                                        style={{
                                            flex: 1,
                                            padding: '14px',
                                            borderRadius: '12px',
                                            border: '1px solid',
                                            borderColor: formData.gender === g.id ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                                            background: formData.gender === g.id ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.02)',
                                            color: formData.gender === g.id ? 'var(--accent)' : 'var(--text-muted)',
                                            fontWeight: '700',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        {g.labels[selectedLang]}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Vitals Section */}
                        <div style={{ gridColumn: 'span 2', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <h4 style={{ gridColumn: 'span 2', marginBottom: '0', fontSize: '1rem', color: 'var(--text-muted)' }}>{t.vitalsLabel}</h4>
                            <div>
                                <label style={{ display: 'block', marginBottom: '12px', fontWeight: '700', color: 'var(--primary)', fontSize: '0.9rem' }}>{t.weightLabel}</label>
                                <input
                                    type="number"
                                    placeholder="e.g. 70"
                                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '16px 16px 16px 16px', color: 'var(--primary)', outline: 'none', fontSize: '1rem' }}
                                    value={formData.weight}
                                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '12px', fontWeight: '700', color: 'var(--primary)', fontSize: '0.9rem' }}>{t.heightLabel}</label>
                                <input
                                    type="number"
                                    placeholder="e.g. 175"
                                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '16px 16px 16px 16px', color: 'var(--primary)', outline: 'none', fontSize: '1rem' }}
                                    value={formData.height}
                                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                                />
                            </div>
                        </div>

                        <div style={{ gridColumn: 'span 2' }}>
                            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '700', color: 'var(--primary)', fontSize: '0.95rem' }}>{t.symptomsLabel}</label>
                            <div style={{ position: 'relative' }}>
                                <Search style={{ position: 'absolute', left: '20px', top: '16px', color: 'var(--accent)' }} size={22} />
                                <input
                                    type="text"
                                    placeholder={selectedLang === 'en' ? "e.g. Sudden headache..." : selectedLang === 'te' ? "ఉదాహరణకు: ఆకస్మిక తలనొప్పి..." : "உதாரணமாக: திடீர் தலைவலி..."}
                                    required
                                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '16px 16px 16px 56px', color: 'var(--primary)', outline: 'none', fontSize: '1rem' }}
                                    value={formData.symptoms}
                                    onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                                />
                            </div>
                        </div>

                        <div style={{ gridColumn: 'span 2' }}>
                            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '700', color: 'var(--primary)', fontSize: '0.95rem' }}>{t.historyLabel}</label>
                            <textarea
                                placeholder={selectedLang === 'en' ? "Existing conditions..." : selectedLang === 'te' ? "ప్రస్తుత ఆరోగ్య పరిస్థితులు..." : "தற்போதுள்ள மருத்துவக் கோளாறுகள்..."}
                                style={{ width: '100%', minHeight: '100px', resize: 'vertical' }}
                                value={formData.history}
                                onChange={(e) => setFormData({ ...formData, history: e.target.value })}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn-primary pulse-primary"
                            style={{
                                gridColumn: 'span 2',
                                marginTop: '16px',
                                cursor: 'pointer',
                                justifyContent: 'center',
                                width: '100%',
                                fontSize: '1.2rem',
                                padding: '1.4rem'
                            }}
                        >
                            <Activity size={24} /> {t.btnLabel}
                        </button>
                    </form>
                </div>

                <AnimatePresence>
                    {result && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="card glass"
                            style={{ padding: '50px', borderLeft: '12px solid var(--accent)', marginBottom: '100px' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <Activity className="text-emerald-500" />
                                    <h3 style={{ margin: 0, color: 'var(--primary)', fontSize: '1.8rem' }}>{t.resultHeading}</h3>
                                </div>
                                <div style={{
                                    padding: '8px 20px',
                                    borderRadius: '12px',
                                    background: result.severity === 'High' ? 'rgba(239, 68, 68, 0.2)' : result.severity === 'Moderate' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                                    color: result.severity === 'High' ? '#f87171' : result.severity === 'Moderate' ? '#fbbf24' : '#34d399',
                                    fontWeight: '800',
                                    fontSize: '0.9rem',
                                    textTransform: 'uppercase'
                                }}>
                                    {t.severityLabel}: {result.severity}
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '40px' }}>
                                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '16px' }}>
                                    <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '4px', color: 'var(--text-muted)' }}>{selectedLang === 'en' ? 'Patient' : selectedLang === 'te' ? 'రోగి' : 'நோயாளி'}</p>
                                    <p style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--primary)' }}>{formData.name}</p>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '16px' }}>
                                    <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '4px', color: 'var(--text-muted)' }}>{selectedLang === 'en' ? 'Age / Gender' : selectedLang === 'te' ? 'వయస్సు / లింగం' : 'வயது / பாலினம்'}</p>
                                    <p style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--primary)' }}>{formData.age}y / {formData.gender}</p>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '16px' }}>
                                    <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '4px', color: 'var(--text-muted)' }}>{t.vitalsSummary}</p>
                                    <p style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--primary)' }}>{formData.weight}kg / {formData.height}cm</p>
                                </div>
                                <div style={{ background: result.bmi > 25 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)', padding: '16px', borderRadius: '16px' }}>
                                    <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '4px', color: 'var(--text-muted)' }}>{t.bmiLabel}</p>
                                    <p style={{ fontSize: '1.4rem', fontWeight: '800', color: result.bmi > 25 ? '#f87171' : '#34d399' }}>{result.bmi || 'N/A'}</p>
                                </div>
                            </div>

                            <div style={{ marginBottom: '40px' }}>
                                <p style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px', color: 'var(--text-muted)', fontWeight: '700' }}>{t.findingsLabel}</p>
                                <p style={{ fontSize: '1.2rem', color: 'var(--text-main)', lineHeight: '1.6', fontWeight: '500' }}>{result.reportMsg}</p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                                <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '30px', borderRadius: '24px' }}>
                                    <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', tracking: '0.1em', marginBottom: '12px', color: '#34d399', fontWeight: '800' }}>{t.supportLabel}</p>
                                    <p style={{ fontSize: '1.4rem', fontWeight: '800', color: '#10b981' }}>{result.reportMeds}</p>
                                </div>

                                <div>
                                    <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', tracking: '0.1em', marginBottom: '12px', color: 'var(--text-muted)', fontWeight: '800' }}>{t.stepsLabel}</p>
                                    <ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
                                        {result.steps.map((step, i) => (
                                            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', color: 'var(--primary)', fontWeight: '600' }}>
                                                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)' }} />
                                                {step}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <p style={{ marginTop: '40px', fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <strong>{selectedLang === 'en' ? 'Medical Disclaimer:' : selectedLang === 'te' ? 'మెడికల్ డిస్క్లైమర్:' : 'மருத்துவ மறுப்பு:'}</strong> {t.disclaimer}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default MedicalAnalysis;
