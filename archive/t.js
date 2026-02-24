// Medical Recommendation Logic
const recommendations = {
    "fever": {
        msg: "It seems like you may have a fever. It's best to visit a general physician for an assessment and further tests.",
        meds: "Dolo 650, Crocin, Calpol, Acetaminophen, Ibuprofen."
    },
    "headache": {
        msg: "Headaches could be signs of many conditions. It is highly recommended to visit a healthcare professional for a thorough examination.",
        meds: "Dolo 650, Aspirin, Ibuprofen."
    },
    "migraine": {
        msg: "Migraines can be quite debilitating. It's best to consult a neurologist for a thorough assessment.",
        meds: "Sumatriptan, Rizatriptan."
    },
    "cold": {
        msg: "You may have a common cold.",
        meds: "Cetirizine, Chlorpheniramine, Paracetamol."
    },
    "flu": {
        msg: "You may have the flu (influenza).",
        meds: "Oseltamivir, Paracetamol."
    },
    "allergy": {
        msg: "You may be suffering from allergic rhinitis.",
        meds: "Cetirizine, Loratadine."
    },
    "asthma": {
        msg: "You may have asthma symptoms.",
        meds: "Montelukast, Theophylline."
    },
    "sinusitis": {
        msg: "You may have sinusitis.",
        meds: "Amoxicillin, Paracetamol, Antihistamines."
    },
    "bronchitis": {
        msg: "You may have bronchitis.",
        meds: "Azithromycin, Paracetamol."
    },
    "pneumonia": {
        msg: "You may have pneumonia symptoms.",
        meds: "Azithromycin, Levofloxacin."
    },
    "strep throat": {
        msg: "You may have strep throat.",
        meds: "Amoxicillin, Azithromycin."
    },
    "ear infection": {
        msg: "You may have an ear infection.",
        meds: "Amoxicillin, Ibuprofen."
    },
    "tonsillitis": {
        msg: "You may have tonsillitis.",
        meds: "Paracetamol, Amoxicillin."
    },
    "tuberculosis": {
        msg: "You may have tuberculosis symptoms. Immediate medical attention is required.",
        meds: "Isoniazid, Rifampin."
    },
    "covid": {
        msg: "You may have COVID-19 symptoms.",
        meds: "Molnupiravir, Paracetamol."
    },
    "dengue": {
        msg: "You may have dengue fever symptoms.",
        meds: "Paracetamol."
    },
    "malaria": {
        msg: "You may have malaria symptoms.",
        meds: "Chloroquine, Artemether-Lumefantrine, Paracetamol."
    },
    "typhoid": {
        msg: "You may have typhoid fever symptoms.",
        meds: "Azithromycin, Ciprofloxacin."
    },
    "cholera": {
        msg: "You may have cholera symptoms.",
        meds: "Doxycycline, Azithromycin."
    },
    "chickenpox": {
        msg: "You may have chickenpox symptoms.",
        meds: "Acyclovir, Paracetamol."
    },
    "shingles": {
        msg: "You may have shingles symptoms.",
        meds: "Acyclovir, Valacyclovir."
    },
    "uti": {
        msg: "You may have a urinary tract infection (UTI).",
        meds: "Nitrofurantoin, Ciprofloxacin."
    },
    "ulcer": {
        msg: "You may have peptic ulcer disease symptoms.",
        meds: "Omeprazole, Pantoprazole."
    },
    "gerd": {
        msg: "You may have gastroesophageal reflux disease (GERD).",
        meds: "Omeprazole, Ranitidine."
    },
    "constipation": {
        msg: "You may be experiencing constipation.",
        meds: "Psyllium husk, Bisacodyl, Lactulose."
    },
    "diarrhea": {
        msg: "You may be experiencing diarrhea.",
        meds: "Loperamide, Bismuth subsalicylate, Zinc tablets."
    },
    "ibs": {
        msg: "You may have irritable bowel syndrome (IBS).",
        meds: "Dicyclomine, Hyoscine."
    },
    "cholesterol": {
        msg: "You may have hypercholesterolemia (high cholesterol).",
        meds: "Atorvastatin, Rosuvastatin."
    }
};

const form = document.getElementById("recommendationForm");
const outputContainer = document.getElementById("recommendationOutput");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const patientName = document.getElementById("patientName").value.trim();
    const age = document.getElementById("age").value.trim();
    const gender = document.getElementById("gender").value;
    const symptomsInput = document.getElementById("symptoms").value.trim().toLowerCase();

    if (!patientName || !age || !gender || !symptomsInput) {
        outputContainer.innerHTML = `<p style="color: red;">Please fill in all fields.</p>`;
        outputContainer.style.display = "block";
        return;
    }

    let reportMsg = "No specific match found for those symptoms. Please consult a doctor for a detailed checkup.";
    let reportMeds = "Consult a physician.";

    if (age < 18) {
        reportMsg = `As ${patientName} is under 18, it is highly advisable to consult a pediatrician for a proper diagnosis.`;
        reportMeds = "Consult a pediatrician.";
    } else {
        // Find best match
        for (const [key, value] of Object.entries(recommendations)) {
            if (symptomsInput.includes(key)) {
                reportMsg = value.msg;
                reportMeds = value.meds;
                break;
            }
        }
    }

    outputContainer.innerHTML = `
        <h3>AI Health Analysis Result</h3>
        <div style="margin-bottom: 2rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
                <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.2rem;">Patient Name</p>
                <p><strong>${patientName}</strong></p>
            </div>
            <div>
                <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.2rem;">Age / Gender</p>
                <p><strong>${age} years / ${gender}</strong></p>
            </div>
        </div>
        <div style="margin-bottom: 2rem;">
            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.2rem;">Analyzed Symptoms</p>
            <p><strong>${symptomsInput}</strong></p>
        </div>
        <div class="rec-box">
            <p style="font-size: 0.9rem; margin-bottom: 0.5rem; font-weight: 600;">Recommendation:</p>
            <p style="font-size: 1.05rem; line-height: 1.4; margin-bottom: 1rem;">${reportMsg}</p>
            <p style="font-size: 0.9rem; margin-bottom: 0.5rem; font-weight: 600;">Possible Medication:</p>
            <p style="font-size: 1.1rem; line-height: 1.4; color: var(--accent); font-weight: 600;">${reportMeds}</p>
        </div>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2rem; font-style: italic;">
            Note: This is an AI-generated suggestion. Please consult a professional medical doctor before taking any medication.
        </p>
    `;

    outputContainer.style.display = "block";
    outputContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
});