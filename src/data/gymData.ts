export interface ProgramItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: 'Strength & Hypertrophy' | 'Conditioning' | 'Coaching & Recovery';
  disciplineLabel: string;
  image: string;
  duration: string;
  intensity: string;
  frequency: string;
  description: string;
  highlights: string[];
  equipment: string[];
}

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  image: string;
  bio: string;
  credentials: string[];
  socials: {
    instagram: string;
    linkedin: string;
    x: string;
  };
}

export interface MembershipTier {
  id: 'basic' | 'pro' | 'elite';
  name: string;
  subtitle: string;
  monthlyPrice: number;
  annualPrice: number;
  featured?: boolean;
  features: string[];
  accessNote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
  spanClass: string;
  objectPosition?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  membership: string;
  tenure: string;
  rating: number;
  image: string;
  imagePosition?: string;
  outcome: string;
  quote: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  sublabel: string;
  isStatic?: boolean;
  displayOverride?: string;
}

export const MEDIA_ASSETS = {
  heroImage: '/src/assets/images/hero_avero_workout_1795712862486.jpg',
  aboutImage: '/src/assets/images/about_avero_club_1795712861278.jpg',
  cinematicImage: '/src/assets/images/cinematic_results_bg_1795712867616.jpg',
  ctaImage: '/src/assets/images/cta_obsidian_movement_1795712872076.jpg',
  // Curated looping workout video sources with graceful fallback to our bespoke high-res photography
  heroVideoSources: [
    'https://videos.pexels.com/video-files/4761426/4761426-uhd_2560_1440_25fps.mp4',
    'https://videos.pexels.com/video-files/5319759/5319759-hd_1920_1080_25fps.mp4',
  ],
  cinematicVideoSources: [
    'https://videos.pexels.com/video-files/4754020/4754020-uhd_2560_1440_25fps.mp4',
    'https://videos.pexels.com/video-files/4761647/4761647-hd_1920_1080_25fps.mp4',
  ],
} as const;

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'programs', label: 'Programs' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'membership', label: 'Membership' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_STATS: StatItem[] = [
  {
    id: 'programs',
    value: 10,
    suffix: '+',
    label: 'Training Programs',
    sublabel: 'Curated athletic disciplines',
  },
  {
    id: 'coaches',
    value: 15,
    suffix: '+',
    label: 'Expert Coaches',
    sublabel: 'Certified performance specialists',
  },
  {
    id: 'dedication',
    value: 100,
    suffix: '%',
    label: 'Dedication',
    sublabel: 'Uncompromising club standards',
  },
  {
    id: 'mindset',
    value: 24,
    suffix: '/7',
    label: 'Fitness Mindset',
    sublabel: 'Round-the-clock discipline',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'strength-training',
    index: '01',
    title: 'STRENGTH TRAINING',
    tagline: 'Build power. Build confidence.',
    category: 'Strength & Hypertrophy',
    disciplineLabel: 'Power & Mechanics',
    image: '/src/assets/images/program_strength_training_1795712865960.jpg',
    duration: '60 Min',
    intensity: 'High Load',
    frequency: '4x Weekly',
    description:
      'Structured progressive overload built around Olympic barbells, calibrated steel plates, and precision velocity tracking. Designed to develop raw structural strength and bulletproof joint mechanics.',
    highlights: [
      'Periodized 12-week squat, deadlift, and press progressions',
      'Barbell velocity & biomechanics video feedback',
      'Custom matte-black competition racks and lifting platforms',
    ],
    equipment: ['Eleiko Competition Bars', 'Calibrated Iron Plates', 'Power Racks'],
  },
  {
    id: 'body-building',
    index: '02',
    title: 'BODY BUILDING',
    tagline: 'Sculpt your strongest physique.',
    category: 'Strength & Hypertrophy',
    disciplineLabel: 'Hypertrophy Lab',
    image: '/src/assets/images/program_body_building_1795712863770.jpg',
    duration: '65 Min',
    intensity: 'Targeted Volume',
    frequency: '5x Weekly',
    description:
      'Precision muscular development leveraging custom plate-loaded biomechanics machines, knurled steel dumbbells up to 75kg, and evidence-backed hypertrophy splits tailored for symmetry and density.',
    highlights: [
      'Targeted mechanical tension and time-under-tension protocols',
      'Dedicated posing & physique symmetry assessment studio',
      'Full custom matte dumbbell wall and dual cable columns',
    ],
    equipment: ['Custom Knurled Dumbbells', 'Plate-Loaded Iso Machines', 'Cable Towers'],
  },
  {
    id: 'cardio-hiit',
    index: '03',
    title: 'CARDIO & HIIT',
    tagline: 'Push your endurance beyond limits.',
    category: 'Conditioning',
    disciplineLabel: 'Metabolic Conditioning',
    image: '/src/assets/images/program_cardio_hiit_1795712864448.jpg',
    duration: '45 Min',
    intensity: 'Max Output',
    frequency: '3–4x Weekly',
    description:
      'High-output anaerobic intervals engineered to elevate VO2 max, accelerate metabolic conditioning, and sharpen mental grit under controlled heart-rate zones.',
    highlights: [
      'Zone-4 and Zone-5 sprint intervals on curved non-motorized treadmills',
      'Heavy battle ropes, SkiErg, and assault bike conditioning circuits',
      'Acoustic lighting atmosphere tuned to work-to-rest intervals',
    ],
    equipment: ['Heavy Battle Ropes', 'Curved Sprint Runners', 'Concept2 Ergs'],
  },
  {
    id: 'personal-training',
    index: '04',
    title: 'PERSONAL TRAINING',
    tagline: 'Training designed around your goals.',
    category: 'Coaching & Recovery',
    disciplineLabel: '1-on-1 Bespoke Coaching',
    image: '/src/assets/images/program_personal_training_1795712865026.jpg',
    duration: '60 Min',
    intensity: 'Tailored',
    frequency: 'Custom Cadence',
    description:
      'Private, hyper-individualized coaching paired with body composition diagnostics, movement screening, and tailored recovery architecture built exclusively around your schedule and ambition.',
    highlights: [
      'Comprehensive 3D posture and joint mobility onboarding',
      'Direct coach accountability and weekly load adjustments',
      'Access to private obsidian coaching suites',
    ],
    equipment: ['Private Coaching Suite', 'Force-Plate Analytics', 'Competition Kettlebells'],
  },
  {
    id: 'functional-fitness',
    index: '05',
    title: 'FUNCTIONAL FITNESS',
    tagline: 'Move better. Perform better.',
    category: 'Conditioning',
    disciplineLabel: 'Athletic Performance',
    image: '/src/assets/images/program_functional_fitness_1795712866662.jpg',
    duration: '50 Min',
    intensity: 'Explosive',
    frequency: '4x Weekly',
    description:
      'Multi-planar athletic conditioning across our 35-meter performance turf lane. Combine weighted sled drives, rotational power, and loaded carries for real-world speed and resilience.',
    highlights: [
      'Weighted prowler sled sprints and deceleration drills',
      'Rotational core power and unilateral stability progressions',
      'Hybrid strength-to-stamina athletic benchmarks',
    ],
    equipment: ['35m Performance Turf', 'Weighted Prowler Sleds', 'Plyometric Blocks'],
  },
  {
    id: 'yoga-recovery',
    index: '06',
    title: 'YOGA & RECOVERY',
    tagline: 'Balance your body and mind.',
    category: 'Coaching & Recovery',
    disciplineLabel: 'Mobility & Sanctuary',
    image: '/src/assets/images/program_yoga_recovery_1795712868143.jpg',
    duration: '55 Min',
    intensity: 'Restorative',
    frequency: 'Daily Sessions',
    description:
      'High-performance longevity inside our basalt-stone recovery sanctuary. Guided athletic mobility, parasympathetic breathwork, and myofascial decompression to keep you training at peak output.',
    highlights: [
      'Athletic vinyasa & end-range joint mobility flows',
      'Guided nasal breathwork for nervous system down-regulation',
      'Contrast recovery pairing with infrared heat and cold plunge',
    ],
    equipment: ['Basalt Mobility Studio', 'Cork Blocks & Straps', 'Compression Boots'],
  },
];

export const TRAINERS: TrainerItem[] = [
  {
    id: 'marcus-vance',
    name: 'MARCUS VANCE',
    role: 'Head of Strength & Conditioning',
    specialization: 'Strength & Olympic Lifting',
    experience: '12 Years Experience',
    image: '/src/assets/images/trainer_marcus_vance_1795712869854.jpg',
    bio: 'Former collegiate strength director specializing in barbell biomechanics, raw force production, and sustainable long-term strength programming for high-performing professionals.',
    credentials: ['CSCS Certified Strength Specialist', 'USA Weightlifting Level 2', 'M.S. Exercise Physiology'],
    socials: {
      instagram: '@marcusvance.avero',
      linkedin: 'marcus-vance-strength',
      x: '@mvance_fit',
    },
  },
  {
    id: 'elena-rostova',
    name: 'ELENA ROSTOVA',
    role: 'Director of Athletic Performance',
    specialization: 'HIIT & Functional Conditioning',
    experience: '9 Years Experience',
    image: '/src/assets/images/trainer_elena_rostova_1795712870144.jpg',
    bio: 'Former national track sprinter who engineers high-precision metabolic conditioning, sprint mechanics, and hybrid endurance blocks that push athletes safely past plateaus.',
    credentials: ['EXOS Performance Specialist', 'NASM Performance Enhancement', 'Precision Nutrition L2'],
    socials: {
      instagram: '@elenarostova.avero',
      linkedin: 'elena-rostova-performance',
      x: '@erostova_perf',
    },
  },
  {
    id: 'julian-kael',
    name: 'JULIAN KAEL',
    role: 'Lead Hypertrophy & Recovery Coach',
    specialization: 'Physique Architecture & Mobility',
    experience: '11 Years Experience',
    image: '/src/assets/images/trainer_julian_kael_1795712871680.jpg',
    bio: 'Combines mechanical-tension hypertrophy science with advanced joint articulation and restorative mobility so members build dense, resilient physiques without burnout.',
    credentials: ['FRC Mobility Specialist', 'ISSN Sports Nutritionist', 'ACE Master Trainer'],
    socials: {
      instagram: '@juliankael.avero',
      linkedin: 'julian-kael-biomechanics',
      x: '@jkael_avero',
    },
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'basic',
    name: 'BASIC',
    subtitle: 'Essential access to the architectural training floor.',
    monthlyPrice: 149,
    annualPrice: 129,
    features: [
      'Gym Access',
      'Standard Equipment',
      'Locker Access',
      'Digital Workout & Load Tracking App',
      'Complimentary Eucalyptus Towel Service',
    ],
    accessNote: 'Illustrative demo rate · No long-term lock-in',
  },
  {
    id: 'pro',
    name: 'PRO',
    subtitle: 'Complete athletic conditioning with coached group sessions.',
    monthlyPrice: 249,
    annualPrice: 212,
    featured: true,
    features: [
      'Everything in Basic',
      'Group Classes',
      'Fitness Assessment',
      'Unlimited HIIT, Functional & Yoga Studio Access',
      'Quarterly Body Composition & Mobility Re-Testing',
    ],
    accessNote: 'Most Popular · Priority class reservation window',
  },
  {
    id: 'elite',
    name: 'ELITE',
    subtitle: 'Private concierge coaching and unlimited recovery sanctuary.',
    monthlyPrice: 429,
    annualPrice: 365,
    features: [
      'Everything in Pro',
      'Personal Training Sessions',
      'Priority Support',
      'Dedicated Private Locker & Laundry Care',
      '4 Monthly Guest Passes for Training Partners',
    ],
    accessNote: 'Limited founding allocation · Concierge onboarding',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gym-interior',
    title: 'Architectural Main Floor',
    category: 'Gym Interior',
    image: '/src/assets/images/about_avero_club_1795712861278.jpg',
    caption: 'Monolithic basalt columns, custom matte steel racks, and diffused architectural cove lighting.',
    spanClass: 'md:col-span-7 md:row-span-2',
    objectPosition: 'object-center',
  },
  {
    id: 'weight-training',
    title: 'Calibrated Strength Zone',
    category: 'Weight Training',
    image: '/src/assets/images/program_strength_training_1795712865960.jpg',
    caption: 'Competition-grade lifting platforms engineered for peak barbell stability.',
    spanClass: 'md:col-span-5 md:row-span-1',
    objectPosition: 'object-center',
  },
  {
    id: 'dumbbells',
    title: 'Precision Free Weights',
    category: 'Dumbbells',
    image: '/src/assets/images/program_body_building_1795712863770.jpg',
    caption: 'Custom-machined knurled steel dumbbells spanning 2kg to 75kg.',
    spanClass: 'md:col-span-5 md:row-span-1',
    objectPosition: 'object-top',
  },
  {
    id: 'cardio-workouts',
    title: 'High-Output Conditioning Bay',
    category: 'Cardio Workouts',
    image: '/src/assets/images/program_cardio_hiit_1795712864448.jpg',
    caption: 'Explosive anaerobic battle rope and sprint lanes built for relentless endurance.',
    spanClass: 'md:col-span-4 md:row-span-1',
    objectPosition: 'object-center',
  },
  {
    id: 'athletes-training',
    title: 'Performance Turf Track',
    category: 'Athletes Training',
    image: '/src/assets/images/program_functional_fitness_1795712866662.jpg',
    caption: '35-meter sled and sprint lane for explosive functional acceleration.',
    spanClass: 'md:col-span-4 md:row-span-1',
    objectPosition: 'object-center',
  },
  {
    id: 'fitness-lifestyle',
    title: 'Basalt Recovery Sanctuary',
    category: 'Fitness Lifestyle',
    image: '/src/assets/images/program_yoga_recovery_1795712868143.jpg',
    caption: 'Restorative mobility and breathwork spaces crafted for total longevity.',
    spanClass: 'md:col-span-4 md:row-span-1',
    objectPosition: 'object-center',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'david-chen',
    name: 'David Chen',
    role: 'Principal Architect · Horizon Studio',
    membership: 'ELITE Member',
    tenure: '14 Months at AVERO',
    rating: 5,
    image: '/src/assets/images/member_david_chen_1795712890400.jpg',
    outcome: '+42 kg Deadlift & Pain-Free Lower Back in 6 Months',
    quote:
      'Before AVERO, I treated workouts as an afterthought between flights. Marcus rebuilt my squat and deadlift mechanics from scratch. The calm, disciplined atmosphere makes 6:00 AM training the sharpest hour of my entire day.',
  },
  {
    id: 'claire-moreau',
    name: 'Claire Moreau',
    role: 'Creative Director · Atelier Nord',
    membership: 'PRO Member',
    tenure: '11 Months at AVERO',
    rating: 5,
    image: '/src/assets/images/member_claire_moreau_1795712873529.jpg',
    outcome: 'Sub-42 Min 10K & 8% Body Composition Shift',
    quote:
      'Every detail feels intentional—from the acoustics in the HIIT bay to the basalt recovery studio. Pairing Elena’s metabolic intervals with Sunday mobility transformed my endurance and energy across long production weeks.',
  },
  {
    id: 'omar-haddad',
    name: 'Omar Haddad',
    role: 'Managing Partner · Kestrel Capital',
    membership: 'ELITE Member',
    tenure: '18 Months at AVERO',
    rating: 5,
    image: '/src/assets/images/program_functional_fitness_1795712866662.jpg',
    imagePosition: 'object-[58%_18%]',
    outcome: '+6.5 kg Lean Muscle Mass & Peak Athletic Conditioning',
    quote:
      'I have belonged to private clubs in London, Tokyo, and New York. Nothing matches AVERO’s focus. There are zero distractions—just world-class iron, coaches who measure real progress, and a community that pushes your standard higher.',
  },
];
