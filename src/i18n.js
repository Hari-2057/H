import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            nav: { home: "Home", about: "About", services: "Services", labTests: "Lab Tests", analysis: "AI Analysis" },
            home: {
                missionBadge: "Next-Gen Medical Intelligence",
                heroTitle: "Advanced Healthcare Powered by AI",
                heroSubtitle: "Experience the future of personal medicine. Our AI-driven platform provides instant medical analysis and tailored health recommendations with unprecedented precision.",
                getStarted: "Start AI Analysis",
                learnMore: "Learn More",
                premiumTitle: "AI Symptom Analysis",
                secureLabTests: "Secure Lab Tests",
                secureLabTestsDesc: "Comprehensive clinical tests with guaranteed privacy and digital delivery.",
                expertLogic: "Expert Medical Logic",
                expertLogicDesc: "Synchronized with global journals for clinical-grade reliability.",
                teamTitle: "Meet Our Team",
                teamSubtitle: "Innovative minds dedicated to revolutionizing the healthcare experience.",
                contactTitle: "Contact Us",
                contactSubtitle: "Have questions? We're here to help. Reach out to us through any of these channels.",
                formName: "Name",
                formEmail: "Email",
                formMessage: "Message",
                formSubmit: "Send Message"
            },
            about: {
                title: "Our Mission",
                subtitle: "Redefining the boundary between patient and healthcare through accessible intelligence and empathetic technology.",
                missionTitle: "Our Mission",
                missionDesc: "To provide exceptional healthcare services through a combination of compassion, innovation, and continuous improvement.",
                visionTitle: "Our Vision",
                visionDesc: "We envision a future where every individual has access to comprehensive healthcare services that enhance their quality of life.",
                whoTitle: "Who We Are",
                whoDesc: "A team of dedicated developers and medical enthusiasts committed to building tools that matter in the real world."
            },
            footer: {
                slogan: "Pioneering modern healthcare through AI-driven diagnostic solutions and person-centered medical support.",
                connect: "Connect",
                office: "Office",
                copyright: "© 2025 HealthCare Services. Digital Excellence by Tech Club.",
                madeWith: "Made with"
            },
            services: { title: "Medical Services", subtitle: "Advanced healthcare solutions powered by clinical research and AI technology." },
            lab: { title: "Lab Diagnostics", desc: "Professional-grade diagnostic testing.", certified: "Certified Laboratory Test", digitalDelivery: "Digital Results Delivery" }
        }
    },
    te: {
        translation: {
            nav: { home: "హోమ్", about: "గురించి", services: "సేవలు", labTests: "ల్యాబ్ పరీక్షలు", analysis: "AI విశ్లేషణ" },
            home: {
                missionBadge: "తదుపరి తరం వైద్య మేధస్సు",
                heroTitle: "AI తో నడిచే అధునాతన ఆరోగ్య సంరక్షణ",
                heroSubtitle: "వ్యక్తిగత వైద్య భవిష్యత్తును అనుభవించండి. మా AI-ఆధారిత ప్లాట్‌ఫారమ్ తక్షణ వైద్య విశ్లేషణ మరియు తగిన ఆరోగ్య సిఫార్సులను అందిస్తుంది.",
                getStarted: "AI విశ్లేషణ ప్రారంభించండి",
                learnMore: "ఇంకా తెలుసుకోండి",
                teamTitle: "మా బృందాన్ని కలవండి",
                contactTitle: "మమ్మల్ని సంప్రదించండి"
            },
            about: {
                title: "మా లక్ష్యం",
                subtitle: "అందుబాటులో ఉన్న ఇంటెలిజెన్స్ మరియు సానుభూతి సాంకేతికత ద్వారా రోగి మరియు ఆరోగ్య సంరక్షణ మధ్య సరిహద్దును పునర్నిర్వచించడం."
            },
            footer: {
                slogan: "AI-ఆధారిత రోగనిర్ధారణ పరిష్కారాల ద్వారా ఆధునిక ఆరోగ్య సంరక్షణకు మార్గదర్శకత్వం.",
                connect: "కనెక్ట్ అవ్వండి",
                office: "కార్యాలయం",
                madeWith: "ప్రేమతో రూపొందించబడింది"
            }
        }
    },
    ta: {
        translation: {
            nav: { home: "முகப்பு", about: "பற்றி", services: "சேவைகள்", labTests: "ஆய்வக சோதனைகள்", analysis: "AI பகுப்பாய்வு" },
            home: {
                missionBadge: "அடுத்த தலைமுறை மருத்துவ நுண்ணறிவு",
                getStarted: "AI பகுப்பாய்வைத் தொடங்கு",
                teamTitle: "எங்கள் குழுவை சந்திக்கவும்"
            },
            about: {
                title: "எங்கள் பணி",
                subtitle: "நுண்ணறிவு மற்றும் அக்கறையுள்ள தொழில்நுட்பத்தின் மூலம் நோயாளிகளுக்கும் சுகாதாரத்திற்கும் இடையிலான எல்லையை மறுவரையறை செய்தல்."
            },
            footer: {
                slogan: "AI-இயங்கும் நோயறிதல் தீர்வுகள் மூலம் நவீன சுகாதார முன்னோடியாக இருத்தல்.",
                connect: "இணையுங்கள்",
                office: "அலுவலகம்",
                madeWith: "தயாரிக்கப்பட்டது"
            }
        }
    },
    hi: {
        translation: {
            nav: { home: "होम", about: "परिचय", services: "सेवाएं", labTests: "लैब टेस्ट", analysis: "AI विश्लेषण" },
            home: {
                missionBadge: "अगली पीढ़ी की चिकित्सा बुद्धिमत्ता",
                getStarted: "AI विश्लेषण शुरू करें",
                teamTitle: "हमारी टीम से मिलें"
            },
            about: {
                title: "हमारा मिशन",
                subtitle: "सुलभ बुद्धिमत्ता और सहानुभूतिपूर्ण तकनीक के माध्यम से रोगी और स्वास्थ्य सेवा के बीच की सीमा को फिर से परिभाषित करना।"
            },
            footer: {
                slogan: "AI-संचालित नैदानिक समाधानों के माध्यम से आधुनिक स्वास्थ्य सेवा का नेतृत्व।",
                connect: "जुड़ें",
                office: "कार्यालय",
                madeWith: "बनाया गया"
            }
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
