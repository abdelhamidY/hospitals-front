export type DiseaseEntry = {
  id: number
  slug: string
  name: string
  category: string
  summary: string
  description: string
  risks: string[]
  doctors: string[]
  urgentNote: string
  details: Array<{
    heading: string
    body: string
  }>
  sourceName: string
  sourceUrl: string
}

export const diseaseDirectory: DiseaseEntry[] = [
  {
    id: 1,
    slug: 'type-2-diabetes',
    name: 'Type 2 Diabetes',
    category: 'Metabolic',
    summary:
      'A chronic condition in which the body does not use insulin well, causing high blood sugar over time.',
    description:
      'Type 2 diabetes affects how the body uses insulin and can raise blood sugar over long periods. Good follow-up matters because complications often build gradually and may affect more than one organ system.',
    risks: [
      'Heart disease and stroke',
      'Chronic kidney disease',
      'Nerve damage and foot problems',
      'Eye damage that can affect vision',
    ],
    doctors: [
      'Primary care doctor',
      'Endocrinologist',
      'Ophthalmologist',
      'Podiatrist',
    ],
    urgentNote:
      'Seek prompt care if blood sugar is very high or very low, if vomiting prevents hydration, or if there is confusion, chest pain, or trouble breathing.',
    details: [
      {
        heading: 'Why follow-up matters',
        body:
          'Blood sugar that stays high over time can quietly damage blood vessels, nerves, kidneys, eyes, and the heart. Regular visits help detect problems early.',
      },
      {
        heading: 'Common care focus',
        body:
          'Care often includes blood sugar review, blood pressure and cholesterol control, foot checks, eye exams, and support with nutrition and medication plans.',
      },
    ],
    sourceName: 'CDC Diabetes Complications',
    sourceUrl: 'https://www.cdc.gov/diabetes/complications/index.html',
  },
  {
    id: 2,
    slug: 'high-blood-pressure',
    name: 'High Blood Pressure',
    category: 'Cardiovascular',
    summary:
      'A condition where blood pressure stays high enough to strain the heart, blood vessels, kidneys, and other organs.',
    description:
      'High blood pressure often has no obvious symptoms, but it can still damage the body over time. It is important to monitor it regularly because serious complications may develop before a person feels unwell.',
    risks: [
      'Stroke',
      'Heart attack or heart failure',
      'Chronic kidney disease',
      'Eye damage and vascular dementia',
    ],
    doctors: [
      'Primary care doctor',
      'Cardiologist',
      'Nephrologist',
      'Emergency doctor for crisis symptoms',
    ],
    urgentNote:
      'Do not wait if blood pressure is extremely high with severe headache, chest pain, trouble speaking, vision change, weakness, or shortness of breath.',
    details: [
      {
        heading: 'Why follow-up matters',
        body:
          'Because hypertension may not cause symptoms, routine checks are often the only way to know if treatment is working or if organ damage risk is increasing.',
      },
      {
        heading: 'Common care focus',
        body:
          'Doctors usually review home readings, medicines, kidney function, heart risk, diet, exercise, and emergency warning signs.',
      },
    ],
    sourceName: 'NHLBI High Blood Pressure Symptoms',
    sourceUrl: 'https://www.nhlbi.nih.gov/health/high-blood-pressure/symptoms',
  },
  {
    id: 3,
    slug: 'asthma',
    name: 'Asthma',
    category: 'Respiratory',
    summary:
      'A long-term lung disease that inflames and narrows the airways, causing episodes of wheezing, cough, and breathing difficulty.',
    description:
      'Asthma is a chronic airway condition that can vary from mild to severe. People often need ongoing review of triggers, inhaler technique, and symptoms so flare-ups are recognized early.',
    risks: [
      'Asthma attacks or flare-ups',
      'Serious breathing difficulty',
      'Worse illness during respiratory infections',
      'Higher chance of pneumonia after flu',
    ],
    doctors: [
      'Primary care doctor',
      'Pulmonologist',
      'Allergist / Immunologist',
      'Emergency doctor for severe attacks',
    ],
    urgentNote:
      'Go for urgent care if rescue treatment is not helping, breathing is getting harder, or speaking full sentences becomes difficult.',
    details: [
      {
        heading: 'Why follow-up matters',
        body:
          'Asthma symptoms can change over time. Regular review helps adjust treatment, reduce attacks, and improve control during allergy or infection seasons.',
      },
      {
        heading: 'Common care focus',
        body:
          'Visits often cover inhaler use, trigger avoidance, symptom frequency, nighttime symptoms, and when to use an asthma action plan or emergency services.',
      },
    ],
    sourceName: 'CDC Asthma and Respiratory Infections',
    sourceUrl: 'https://www.cdc.gov/asthma/respiratory-infections/index.html',
  },
  {
    id: 4,
    slug: 'pneumonia',
    name: 'Pneumonia',
    category: 'Respiratory',
    summary:
      'An infection of the lungs that can range from mild illness to severe disease requiring hospital care.',
    description:
      'Pneumonia affects the lungs and can become serious, especially in older adults, young children, or people with chronic health conditions. Timely assessment matters because breathing status can worsen quickly.',
    risks: [
      'Low oxygen and breathing problems',
      'More severe illness in older adults and young children',
      'Higher risk with chronic diseases or weak immunity',
      'Possible hospitalization',
    ],
    doctors: [
      'Primary care doctor',
      'Pulmonologist',
      'Infectious disease specialist',
      'Emergency doctor for severe breathing symptoms',
    ],
    urgentNote:
      'Seek urgent evaluation for chest pain, blue lips, confusion, worsening shortness of breath, or signs of dehydration or low oxygen.',
    details: [
      {
        heading: 'Why follow-up matters',
        body:
          'Some people recover at home, while others may need oxygen, imaging, or hospital care. Follow-up helps confirm that symptoms are improving and complications are not developing.',
      },
      {
        heading: 'Common care focus',
        body:
          'Doctors often assess breathing difficulty, hydration, oxygen level, infection severity, and whether the person has other conditions that raise risk.',
      },
    ],
    sourceName: 'CDC Pneumonia Risk Factors',
    sourceUrl: 'https://www.cdc.gov/pneumonia/risk-factors/index.html',
  },
  {
    id: 5,
    slug: 'migraine',
    name: 'Migraine',
    category: 'Neurology',
    summary:
      'A neurological condition that can cause severe headache along with nausea, vomiting, and sensitivity to light or sound.',
    description:
      'Migraine is more than a simple headache. It can interfere strongly with daily life and sometimes includes neurologic symptoms that need careful evaluation, especially if a pattern changes.',
    risks: [
      'Severe pain that disrupts work or daily life',
      'Nausea, vomiting, and dehydration',
      'Neurologic symptoms that can resemble other urgent conditions',
      'Repeated attacks that reduce quality of life',
    ],
    doctors: [
      'Primary care doctor',
      'Neurologist',
      'Emergency doctor if symptoms are unusual or sudden',
    ],
    urgentNote:
      'Get urgent care if a headache is sudden and severe, is different from usual migraine, or comes with weakness, confusion, fainting, seizure, or new vision loss.',
    details: [
      {
        heading: 'Why follow-up matters',
        body:
          'Frequent or changing migraine attacks may need preventive treatment or evaluation for other causes. Tracking patterns helps guide more effective care.',
      },
      {
        heading: 'Common care focus',
        body:
          'Doctors often review triggers, headache frequency, associated symptoms, daily impact, hydration, sleep, and whether symptoms fit the usual migraine pattern.',
      },
    ],
    sourceName: 'MedlinePlus Migraine Encyclopedia',
    sourceUrl: 'https://medlineplus.gov/ency/article/000709.htm',
  },
  {
    id: 6,
    slug: 'chronic-kidney-disease',
    name: 'Chronic Kidney Disease',
    category: 'Kidney',
    summary:
      'A long-term condition in which the kidneys are damaged and cannot filter blood as they should.',
    description:
      'Chronic kidney disease develops when the kidneys can no longer filter blood properly over time. Ongoing monitoring is important because kidney function may decline gradually and affect blood pressure, fluid balance, and overall health.',
    risks: [
      'Progressive kidney failure',
      'Fluid and waste buildup in the body',
      'Blood pressure complications',
      'Need for advanced treatment if disease worsens',
    ],
    doctors: [
      'Primary care doctor',
      'Nephrologist',
      'Dietitian',
      'Cardiologist when blood pressure or heart risk is involved',
    ],
    urgentNote:
      'Seek prompt medical care for shortness of breath, swelling that worsens quickly, severe weakness, confusion, or a sharp decrease in urination.',
    details: [
      {
        heading: 'Why follow-up matters',
        body:
          'Kidney disease can worsen without obvious symptoms. Regular testing helps monitor kidney function, electrolytes, blood pressure, and the need for treatment changes.',
      },
      {
        heading: 'Common care focus',
        body:
          'Visits often include lab review, medication safety, blood pressure control, swelling, diet planning, and signs that kidney function is changing.',
      },
    ],
    sourceName: 'MedlinePlus Chronic Kidney Disease',
    sourceUrl: 'https://medlineplus.gov/chronickidneydisease.html',
  },
]
