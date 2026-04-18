const createMedicineImage = (
  label: string,
  sublabel: string,
  primary: string,
  secondary: string,
) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480">
      <defs>
        <linearGradient id="card" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${primary}" />
          <stop offset="100%" stop-color="${secondary}" />
        </linearGradient>
      </defs>
      <rect width="640" height="480" rx="36" fill="#f4f8fc"/>
      <rect x="44" y="44" width="552" height="392" rx="30" fill="url(#card)" opacity="0.12"/>
      <rect x="98" y="98" width="168" height="238" rx="30" fill="#ffffff"/>
      <rect x="124" y="74" width="116" height="46" rx="16" fill="${primary}"/>
      <rect x="124" y="146" width="116" height="96" rx="20" fill="${secondary}" opacity="0.18"/>
      <rect x="124" y="270" width="100" height="12" rx="6" fill="#d5e1ea"/>
      <rect x="124" y="294" width="84" height="12" rx="6" fill="#d5e1ea"/>
      <rect x="308" y="128" width="210" height="148" rx="26" fill="#ffffff"/>
      <rect x="334" y="154" width="88" height="88" rx="18" fill="${primary}" opacity="0.14"/>
      <circle cx="378" cy="198" r="24" fill="${primary}"/>
      <rect x="442" y="168" width="52" height="12" rx="6" fill="#d5e1ea"/>
      <rect x="442" y="190" width="42" height="12" rx="6" fill="#d5e1ea"/>
      <rect x="442" y="212" width="60" height="12" rx="6" fill="#d5e1ea"/>
      <text x="308" y="338" fill="#17324a" font-size="34" font-weight="700" font-family="Inter, Arial, sans-serif">${label}</text>
      <text x="308" y="372" fill="#60778a" font-size="22" font-family="Inter, Arial, sans-serif">${sublabel}</text>
    </svg>
  `

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

export type MedicineEntry = {
  id: number
  slug: string
  name: string
  pharmacyName: string
  category: string
  shortDescription: string
  description: string
  dosage: string
  usage: string
  price: number
  stockStatus: string
  image: string
  benefits: string[]
  directions: string[]
  warnings: string[]
}

export const medicineCatalog: MedicineEntry[] = [
  {
    id: 1,
    slug: 'panadol-extra-500mg',
    name: 'Panadol Extra 500mg',
    pharmacyName: 'CarePlus Pharmacy',
    category: 'Pain Relief',
    shortDescription:
      'Fast pain relief tablets for headache, body pain, and fever support.',
    description:
      'Panadol Extra 500mg is presented as a mock pharmacy product for the website storefront. Users can open the medicine page, review its details, add it to cart, and continue to the order flow.',
    dosage: '500mg tablets',
    usage: 'Pain relief and fever support',
    price: 35,
    stockStatus: 'In stock',
    image: createMedicineImage('Panadol Extra', 'Pain Relief', '#1d6fb0', '#4da9d6'),
    benefits: [
      'Suitable for a pharmacy product ordering experience',
      'Useful example of an everyday medicine card',
      'Can be promoted on the home page and store page',
    ],
    directions: [
      'Read the product directions before use.',
      'Use only according to package instructions or pharmacist guidance.',
      'Open the cart page to send the final order request.',
    ],
    warnings: [
      'Do not exceed recommended use.',
      'Seek pharmacist or medical advice if symptoms continue.',
    ],
  },
  {
    id: 2,
    slug: 'advil-ibuprofen-200mg',
    name: 'Advil Ibuprofen 200mg',
    pharmacyName: 'LifeBridge Pharmacy',
    category: 'Pain Relief',
    shortDescription:
      'Pain relief tablets often selected for body pain and inflammation support.',
    description:
      'Advil Ibuprofen 200mg demonstrates how the website can present pharmacy products with stronger detail pages and a direct add-to-cart action.',
    dosage: '200mg tablets',
    usage: 'Pain and inflammation support',
    price: 42,
    stockStatus: 'In stock',
    image: createMedicineImage('Advil', 'Ibuprofen 200mg', '#2b7f6d', '#6cc3ae'),
    benefits: [
      'Expands the online pharmacy catalog',
      'Gives users a clear medicine detail page',
      'Supports repeat shopping behavior',
    ],
    directions: [
      'Review the package instructions before ordering.',
      'Use as directed by the product label or pharmacist.',
      'Ask the pharmacy team if you need clarification.',
    ],
    warnings: [
      'Some users may need advice before using ibuprofen.',
      'Stop use and seek help if unusual side effects appear.',
    ],
  },
  {
    id: 3,
    slug: 'ventolin-inhaler',
    name: 'Ventolin Inhaler',
    pharmacyName: 'AirCare Pharmacy',
    category: 'Respiratory',
    shortDescription:
      'A respiratory care product shown here as part of the pharmacy storefront demo.',
    description:
      'Ventolin Inhaler is included as a mock respiratory product to show how pharmacies can publish specialized products online with better detail, cart support, and a cleaner order journey.',
    dosage: 'Metered inhaler',
    usage: 'Respiratory support',
    price: 95,
    stockStatus: 'Prescription review required',
    image: createMedicineImage('Ventolin', 'Respiratory Care', '#155588', '#79bce2'),
    benefits: [
      'Useful for demonstrating pharmacy product detail pages',
      'Shows how stock and review status can be displayed clearly',
      'Fits a more advanced digital pharmacy catalog',
    ],
    directions: [
      'Check the pharmacy review requirements before ordering.',
      'Use the product according to your approved treatment plan.',
      'Contact the pharmacy if verification is needed.',
    ],
    warnings: [
      'Worsening breathing symptoms need urgent medical attention.',
      'Users should follow clinician and pharmacist guidance closely.',
    ],
  },
  {
    id: 4,
    slug: 'omeprazole-20mg',
    name: 'Omeprazole 20mg',
    pharmacyName: 'DigestRx Pharmacy',
    category: 'Digestive Care',
    shortDescription:
      'A digestive support product page mockup for reflux and stomach-acid related use.',
    description:
      'Omeprazole 20mg is included to show how the online pharmacy can cover digestive care items and let users move from a simple card into a fuller product detail page.',
    dosage: '20mg capsules',
    usage: 'Digestive and reflux support',
    price: 58,
    stockStatus: 'In stock',
    image: createMedicineImage('Omeprazole', 'Digestive Care', '#8c5bd6', '#c2a2f5'),
    benefits: [
      'Useful example of a medicine list card',
      'Works well in the mock storefront flow',
      'Suitable for home-page highlighting',
    ],
    directions: [
      'Read the medicine details before use.',
      'Use the product as directed by the package or pharmacist.',
      'Seek advice if symptoms persist.',
    ],
    warnings: [
      'Long-term symptoms may require clinician review.',
      'Do not ignore severe abdominal symptoms.',
    ],
  },
  {
    id: 5,
    slug: 'vitamin-d3-2000iu',
    name: 'Vitamin D3 2000 IU',
    pharmacyName: 'SunWell Pharmacy',
    category: 'Supplements',
    shortDescription:
      'A daily vitamin supplement shown as part of the online pharmacy catalog.',
    description:
      'Vitamin D3 2000 IU demonstrates how pharmacies can sell wellness and supplement products alongside medicines through the same digital shopping journey.',
    dosage: '2000 IU softgels',
    usage: 'Daily supplement support',
    price: 48,
    stockStatus: 'In stock',
    image: createMedicineImage('Vitamin D3', 'Daily Support', '#d48c19', '#f1c56f'),
    benefits: [
      'Broadens the pharmacy storefront offering',
      'Supports repeat purchasing behavior',
      'Fits future refill or subscription concepts',
    ],
    directions: [
      'Use according to the package directions.',
      'Keep the routine consistent if advised.',
      'Ask a pharmacist if using several products together.',
    ],
    warnings: [
      'Some users may need professional guidance before use.',
      'Do not exceed recommended use without advice.',
    ],
  },
  {
    id: 6,
    slug: 'ors-hydration-sachets',
    name: 'ORS Hydration Sachets',
    pharmacyName: 'FamilyFirst Pharmacy',
    category: 'Wellness',
    shortDescription:
      'Hydration support sachets suitable for a quick pharmacy cart ordering flow.',
    description:
      'ORS Hydration Sachets are included as a simple, familiar product to demonstrate fast-moving pharmacy items that can be selected online and sent through the order cart.',
    dosage: 'Single-use sachets',
    usage: 'Hydration support',
    price: 22,
    stockStatus: 'In stock',
    image: createMedicineImage('ORS', 'Hydration Support', '#1f9a7e', '#78d0ba'),
    benefits: [
      'Good example of a simple add-to-cart item',
      'Easy to present on both home and listing pages',
      'Supports quick order behavior',
    ],
    directions: [
      'Review package instructions before use.',
      'Use the sachets only as directed.',
      'Seek advice if symptoms worsen or continue.',
    ],
    warnings: [
      'Severe dehydration needs medical evaluation.',
      'Do not delay urgent treatment if warning symptoms appear.',
    ],
  },
]
