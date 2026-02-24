import React from 'react';
import { motion } from 'framer-motion';
import { Info, Target, Eye } from 'lucide-react';

const About = () => {
    return (
        <div className="container" style={{ paddingTop: '50px' }}>
            <header style={{ textAlign: 'center', marginBottom: '80px' }}>
                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ marginBottom: '20px' }}
                >
                    About Our Mission
                </motion.h1>
                <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.2rem' }}>
                    Redefining the boundary between patient and healthcare through accessible intelligence.
                </p>
            </header>

            <div className="grid-3" style={{ marginBottom: '100px' }}>
                <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="card glass">
                    <Target className="text-emerald-500 mb-4" size={32} />
                    <h3>Our Mission</h3>
                    <p>To provide exceptional healthcare services through a combination of compassion, innovation, and continuous improvement.</p>
                </motion.div>

                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="card glass">
                    <Eye className="text-emerald-500 mb-4" size={32} />
                    <h3>Our Vision</h3>
                    <p>We envision a future where every individual has access to comprehensive healthcare services that enhance their quality of life.</p>
                </motion.div>

                <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="card glass">
                    <Info className="text-emerald-500 mb-4" size={32} />
                    <h3>Who We Are</h3>
                    <p>A team of dedicated developers and medical enthusiasts committed to building tools that matter in the real world.</p>
                </motion.div>
            </div>

            <section className="glass" style={{ padding: '60px', marginBottom: '100px' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h2 style={{ marginBottom: '30px', textAlign: 'center' }}>The Technology Behind It</h2>
                    <p style={{ fontSize: '1.1rem', marginBottom: '20px', lineHeight: '1.8' }}>
                        Our Medical Recommendation System leverages cutting-edge AI technology to assist patients and healthcare providers in making informed decisions. By analyzing symptoms, medical history, and other relevant data, our system provides personalized health recommendations to improve patient outcomes and streamline healthcare processes.
                    </p>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                        Designed with user privacy and security in mind, we ensure that all patient data is handled with the utmost confidentiality. Our system is continually updated to incorporate the latest medical research and advancements, ensuring reliable and accurate recommendations.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default About;
