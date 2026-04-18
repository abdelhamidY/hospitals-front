export type ProjectFeature = {
  id: number
  slug: string
  navLabel: string
  category: string
  title: string
  description: string
  overview: string
  points: string[]
  sections: Array<{
    heading: string
    body: string
  }>
  highlights: Array<{
    label: string
    value: string
  }>
  outcomes: string[]
  solution?: {
    title: string
    summary: string
    pillars: Array<{
      title: string
      description: string
    }>
  }
}

export const projectFeatures: ProjectFeature[] = [
  {
    id: 1,
    slug: 'unified-patient-provider-pharmacy-platform',
    navLabel: 'Platform',
    category: 'Connected Care',
    title: 'Unified patient–provider–pharmacy platform',
    description:
      'A connected digital experience that links patients, healthcare providers, and pharmacies in one system for smoother communication and service delivery.',
    overview:
      'This page presents a unified care coordination model where core healthcare participants work inside one digital environment. Patients can follow service steps more clearly, providers can review interactions in one place, and pharmacies can respond with better visibility into requests and fulfillment status.',
    points: [
      'Centralized patient interaction flow',
      'Improved coordination between clinics and pharmacies',
      'Reduced manual communication gaps',
      'Better service visibility across stakeholders',
    ],
    sections: [
      {
        heading: 'How the feature supports daily operations',
        body:
          'The platform reduces fragmentation by placing communication, service follow-up, and workflow status inside a single interface. Instead of relying on separate channels, users can review relevant actions from one page structure.',
      },
      {
        heading: 'Where it fits in the website',
        body:
          'This feature page can represent the central product overview for the wider hospital system. It works well as an entry point for visitors who need to understand how patients, providers, and pharmacies interact across the website.',
      },
    ],
    highlights: [
      { label: 'Primary users', value: 'Patients, providers, pharmacies' },
      { label: 'Main purpose', value: 'Shared workflow visibility' },
      { label: 'Navigation role', value: 'Core platform page' },
    ],
    outcomes: [
      'Less communication friction between stakeholders',
      'Better consistency across service handoffs',
      'Stronger visibility into patient support progress',
    ],
  },
  {
    id: 2,
    slug: 'chronic-disease-monitoring-and-reminders',
    navLabel: 'Monitoring',
    category: 'Monitoring',
    title: 'Chronic disease monitoring and reminders',
    description:
      'A monitoring interface that helps users track ongoing conditions and receive timely reminders for medication, follow-ups, and routine care.',
    overview:
      'This feature page focuses on ongoing care management for patients with recurring health needs. The interface helps organize reminders, planned check-ins, and progress tracking so users remain engaged over longer periods of care.',
    points: [
      'Medication reminder workflows',
      'Scheduled health follow-up notifications',
      'Support for recurring health tracking',
      'Better long-term patient engagement',
    ],
    sections: [
      {
        heading: 'Reminder and follow-up experience',
        body:
          'The content on this page should explain how reminders help patients stay on track with medication plans and return visits. It also shows how long-term monitoring becomes easier when repeat actions are clearly scheduled and presented.',
      },
      {
        heading: 'Value for patient engagement',
        body:
          'By presenting recurring tasks clearly, the page supports stronger engagement and more reliable follow-through. This is especially useful for care programs that depend on routine behavior over weeks or months.',
      },
    ],
    highlights: [
      { label: 'Primary users', value: 'Patients and care coordinators' },
      { label: 'Main purpose', value: 'Recurring care support' },
      { label: 'Navigation role', value: 'Condition management page' },
    ],
    outcomes: [
      'Improved adherence to medication and follow-up plans',
      'More consistent tracking of ongoing conditions',
      'Stronger engagement in long-term care journeys',
    ],
    solution: {
      title: 'A practical solution for chronic disease monitoring and reminders',
      summary:
        'The strongest frontend-first solution is a patient care workflow that combines a daily reminder center, a follow-up calendar, simple condition tracking, and escalation prompts for missed actions. This gives patients a clear routine and gives care teams a predictable structure to review.',
      pillars: [
        {
          title: 'Daily medication reminder center',
          description:
            'Present medication times in a simple day-by-day schedule with clear status markers such as upcoming, completed, or missed. This reduces confusion and makes routine adherence easier.',
        },
        {
          title: 'Follow-up and visit scheduling timeline',
          description:
            'Show the next appointment, lab date, or review milestone in a single timeline. Patients immediately understand what is due next without searching across separate screens.',
        },
        {
          title: 'Condition tracking and symptom check-ins',
          description:
            'Allow recurring health indicators such as blood pressure, glucose level, or symptom notes to be logged through small repeatable forms. This creates a visible record of progress over time.',
        },
        {
          title: 'Escalation logic for missed actions',
          description:
            'If reminders are repeatedly missed, surface a stronger message, a care-coordinator alert, or a recommendation to contact the clinic. This turns reminders into meaningful follow-up support instead of passive notifications.',
        },
      ],
    },
  },
  {
    id: 3,
    slug: 'hospital-and-clinic-capacity-optimization',
    navLabel: 'Capacity',
    category: 'Operations',
    title: 'Hospital and clinic capacity optimization',
    description:
      'A dashboard-oriented feature set designed to support smarter management of appointments, doctor availability, and healthcare facility capacity.',
    overview:
      'This page represents the operations side of the website. It highlights how hospital and clinic teams can review demand, plan capacity, and support better scheduling outcomes through clearer operational visibility.',
    points: [
      'Appointment load visibility',
      'Clinic resource allocation support',
      'Capacity-aware scheduling ideas',
      'Operational efficiency improvements',
    ],
    sections: [
      {
        heading: 'Operational planning support',
        body:
          'The page content shows how administrators can review appointment patterns, identify resource pressure, and make practical planning decisions. A standard dashboard presentation helps communicate this value clearly to operational stakeholders.',
      },
      {
        heading: 'Website role for hospital teams',
        body:
          'Within the website, this page can serve leadership, scheduling teams, and clinic managers who need a concise explanation of how the platform supports daily operations and capacity balancing.',
      },
    ],
    highlights: [
      { label: 'Primary users', value: 'Hospital and clinic managers' },
      { label: 'Main purpose', value: 'Scheduling and resource planning' },
      { label: 'Navigation role', value: 'Operations overview page' },
    ],
    outcomes: [
      'Better allocation of staff and appointment slots',
      'Improved awareness of operational constraints',
      'More efficient day-to-day service planning',
    ],
  },
  {
    id: 4,
    slug: 'ai-assisted-symptom-guidance-and-health-insights',
    navLabel: 'AI Care',
    category: 'Digital Assistance',
    title: 'AI-assisted symptom guidance and health insights',
    description:
      'An intelligent assistance layer that helps users understand symptoms and receive basic health guidance with clear and user-friendly presentation.',
    overview:
      'This page explains a guided digital assistance experience for early symptom exploration and general health information. The focus is on presenting understandable first-level guidance in a supportive, user-friendly website page.',
    points: [
      'Simple symptom-based assistance flow',
      'User-friendly health insight presentation',
      'Faster first-level guidance',
      'Better digital health experience',
    ],
    sections: [
      {
        heading: 'Guidance-first page content',
        body:
          'The page is suited for explaining how users can receive simple assistance before moving into deeper clinical workflows. Clear writing and basic structured sections are important so the website remains approachable to general users.',
      },
      {
        heading: 'Presentation expectations',
        body:
          'This page should remain informative and careful in tone. It positions the feature as supportive guidance rather than a replacement for professional care, which keeps the website content responsible and easier to trust.',
      },
    ],
    highlights: [
      { label: 'Primary users', value: 'Patients and general visitors' },
      { label: 'Main purpose', value: 'Early digital guidance' },
      { label: 'Navigation role', value: 'Assistance and insights page' },
    ],
    outcomes: [
      'Faster access to understandable first-level guidance',
      'Clearer digital entry point for symptom-related questions',
      'Improved user confidence in navigating health information',
    ],
  },
  {
    id: 5,
    slug: 'secure-digital-payments-and-cloud-dashboards',
    navLabel: 'Payments',
    category: 'Payments and Reporting',
    title: 'Secure digital payments and cloud dashboards',
    description:
      'A modern interface for managing secure online payments and reviewing healthcare operations through cloud-based dashboards and reports.',
    overview:
      'This page combines two practical website concerns: secure online payment workflows and operational reporting visibility. It is useful for organizations that want one digital channel for transactional tasks and management review.',
    points: [
      'Secure payment experience',
      'Dashboard summary cards',
      'Cloud-based access to operational insights',
      'Easy visibility into key metrics',
    ],
    sections: [
      {
        heading: 'Payment flow explanation',
        body:
          'The page can present how patients or partner organizations complete digital transactions through a secure and straightforward process. Standard form design and concise trust-building language work well for this area of the site.',
      },
      {
        heading: 'Reporting and dashboard context',
        body:
          'The same page can also explain how administrators review high-level operational metrics through cloud-connected dashboards. This supports both finance and oversight use cases without needing backend integration in the demo.',
      },
    ],
    highlights: [
      { label: 'Primary users', value: 'Patients and administrators' },
      { label: 'Main purpose', value: 'Payments and reporting visibility' },
      { label: 'Navigation role', value: 'Business operations page' },
    ],
    outcomes: [
      'Clearer digital payment journey for users',
      'Simpler visibility into operational metrics',
      'Better alignment between transactions and reporting',
    ],
  },
]
