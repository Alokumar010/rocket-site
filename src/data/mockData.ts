export type LocalImagePath =
  | "/images/space-bg.png"
  | "/images/rocket-vehicle.png"
  | "/images/earth-horizon.png"
  | "/images/news-1.png"
  | "/images/news-2.png";

export type NavigationItem = {
  label: string;
  href: string;
};

export type RocketFeature = {
  id: string;
  title: string;
  description: string;
  actionLabel: string | null;
  action: "research" | "approach";
};

export type ResearchPillar = {
  index: string;
  title: string;
  description: string;
  tag: string;
};

export type ResearchProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type ResearchSignal = {
  label: string;
  level: number;
};

export type NewsItem = {
  category: string;
  title: string;
  description: string;
  image: LocalImagePath;
  imageAlt: string;
  imagePosition: string;
  readTime: string;
  href: string;
};

export const companyProfile = {
  name: "RAYARC",
  descriptor: "Aerospace Research & Engineering",
  shortDescriptor: "Aerospace",
  positioning: "India's frontier in rocketry",
} as const;

export const siteAssets = {
  spaceBackground: "/images/space-bg.png",
  rocketVehicle: "/images/rocket-vehicle.png",
  earthHorizon: "/images/earth-horizon.png",
} satisfies Record<string, LocalImagePath>;

export const navigation: NavigationItem[] = [
  { label: "Technology", href: "#rocket" },
  { label: "Research", href: "#research" },
  { label: "Our story", href: "#journey" },
  { label: "Updates", href: "#news" },
  { label: "Contact", href: "#contact" },
];

export const heroContent = {
  eyebrow: "India's frontier in rocketry",
  title: "Engineering advanced rocket propulsion systems.",
  description:
    "Advancing propulsion research through rigorous experimentation, precision instrumentation, and engineering excellence.",
  specification:
    "PROPULSION RESEARCH · PRECISION INSTRUMENTATION · EXPERIMENTAL ENGINEERING",
} as const;

export const rocketFeatures: RocketFeature[] = [
  {
    id: "propulsion",
    title: "Propulsion systems",
    description:
      "Explore propulsion concepts through engineering analysis, controlled experimentation, and a continuous process of refinement.",
    actionLabel: "Explore research",
    action: "research",
  },
  {
    id: "instrumentation",
    title: "Precision instrumentation",
    description:
      "Measurement and data acquisition help turn complex test conditions into useful engineering insight.",
    actionLabel: "Our approach",
    action: "approach",
  },
  {
    id: "engineering-software",
    title: "Engineering software",
    description:
      "Purpose-built software, simulation workflows, and analytical tools can support design exploration and experimental interpretation.",
    actionLabel: "Explore research",
    action: "research",
  },
  {
    id: "validation",
    title: "Experimental validation",
    description:
      "Structured testing and careful analysis provide a foundation for evaluating designs and guiding future development.",
    actionLabel: "Our approach",
    action: "approach",
  },
];

export const researchContent = {
  eyebrow: "Research · Development · Validation",
  title: "Engineering through experimentation.",
  description:
    "A research-led approach brings together propulsion development, instrumentation, software, and practical testing to investigate challenging engineering problems.",
  missionTitle: "Our mission",
  missionDescription:
    "To contribute to India's aerospace capability through disciplined research, practical engineering, and a culture of continuous learning.",
  approachTitle: "How we approach the work",
  approachDescription:
    "Define the question. Build the tools. Measure carefully. Analyse the results. Use what is learned to guide the next iteration.",
  whyTitle: "Why we exist",
  whyDescription:
    "Aerospace progress is built through curiosity, repeatable methods, and the willingness to investigate difficult engineering questions. RAYARC's sample story is framed around making that process visible.",
  futureTitle: "Looking forward",
  futureDescription:
    "A long-term view shaped by research, technical learning, collaboration, and the next generation of aerospace engineering challenges.",
  dashboardEyebrow: "Engineering workspace / concept view",
  dashboardTitle: "From signal to insight",
  dashboardNote:
    "Illustrative interface only — these visual indicators are mock data, not live measurements or company test results.",
} as const;

export const researchPillars: ResearchPillar[] = [
  {
    index: "01",
    title: "Technology development",
    description:
      "Engineering software, analytical workflows, and instrumentation concepts that support research and development.",
    tag: "TOOLS & SYSTEMS",
  },
  {
    index: "02",
    title: "Ongoing research",
    description:
      "Exploring propulsion and aerospace challenges through structured experiments, design studies, and validation.",
    tag: "INVESTIGATION",
  },
  {
    index: "03",
    title: "Precision and measurement",
    description:
      "Using reliable measurement practices and thoughtful data analysis to better understand system behaviour.",
    tag: "DATA & INSIGHT",
  },
];

export const researchProcess: ResearchProcessStep[] = [
  {
    number: "01",
    title: "Define",
    description:
      "Frame the engineering question and the conditions to investigate.",
  },
  {
    number: "02",
    title: "Instrument",
    description: "Prepare the measurement approach and supporting tools.",
  },
  {
    number: "03",
    title: "Experiment",
    description: "Observe system behaviour through structured testing.",
  },
  {
    number: "04",
    title: "Analyse",
    description: "Interpret the results and identify the next iteration.",
  },
];

export const researchSignals: ResearchSignal[] = [
  { label: "Signal acquisition", level: 78 },
  { label: "System response", level: 56 },
  { label: "Data interpretation", level: 88 },
  { label: "Design iteration", level: 67 },
];

export const newsContent = {
  eyebrow: "Notes from the engineering floor",
  title: "Research in progress.",
  description:
    "A sample editorial view of the questions, processes, and engineering disciplines that shape aerospace development.",
  sampleLabel: "Illustrative editorial / mock content",
} as const;

export const newsItems: NewsItem[] = [
  {
    category: "Test infrastructure",
    title: "Building a foundation for propulsion testing",
    description:
      "A look at the fixtures, test environments, and preparation that support disciplined experimental work.",
    image: "/images/news-1.png",
    imageAlt: "Rocket propulsion test stand during a ground test",
    imagePosition: "50% 50%",
    readTime: "4 MIN READ",
    href: "#contact",
  },
  {
    category: "Systems engineering",
    title: "Understanding pressure systems",
    description:
      "Exploring vessel fabrication, pressure-system considerations, and the importance of careful engineering validation.",
    image: "/images/news-2.png",
    imageAlt:
      "Large aerospace vessel being assembled in an engineering workshop",
    imagePosition: "50% 48%",
    readTime: "5 MIN READ",
    href: "#contact",
  },
  {
    category: "Experimental methods",
    title: "Learning through controlled experiments",
    description:
      "Why a repeatable test process, clear instrumentation, and careful documentation matter in development.",
    image: "/images/news-1.png",
    imageAlt: "Experimental aerospace test infrastructure",
    imagePosition: "72% 54%",
    readTime: "3 MIN READ",
    href: "#contact",
  },
  {
    category: "Engineering practice",
    title: "From measurement to engineering insight",
    description:
      "A sample look at how measurements and analysis can inform design decisions and future test planning.",
    image: "/images/news-2.png",
    imageAlt: "Aerospace engineering hardware in a workshop",
    imagePosition: "28% 52%",
    readTime: "4 MIN READ",
    href: "#contact",
  },
];

export const contactContent = {
  eyebrow: "The next chapter starts here",
  title: "Let's engineer what comes next.",
  description:
    "Have a research question, collaboration idea, or engineering enquiry? Start a conversation with the RAYARC team.",
  modalTitle: "Connect with RAYARC",
  modalDescription:
    "This is a sample contact experience. Official email addresses, phone numbers, and enquiry destinations can be added when they are approved for publication.",
} as const;

export type JourneyStage = {
  number: string;
  title: string;
  description: string;
  marker: string;
};

export const journeyContent = {
  eyebrow: "A research mindset / an engineering journey",
  title: "Progress is built one question at a time.",
  description:
    "A sample view of the engineering cycle behind aerospace research. These stages describe an approach, not dated company milestones or a verified company history.",
  note: "Illustrative journey · No historical dates or completed milestones implied",
} as const;

export const journeyStages: JourneyStage[] = [
  {
    number: "01",
    title: "Question",
    description:
      "Start with a clear engineering challenge, define what needs to be understood, and identify the questions worth investigating.",
    marker: "CURIOSITY",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Translate the question into concepts, models, instrumentation plans, and a practical route for evaluation.",
    marker: "ENGINEERING",
  },
  {
    number: "03",
    title: "Experiment",
    description:
      "Use structured methods and careful measurement to observe system behaviour and gather useful evidence.",
    marker: "VALIDATION",
  },
  {
    number: "04",
    title: "Learn",
    description:
      "Interpret what the data suggests, document the learning, and use it to shape the next engineering iteration.",
    marker: "ITERATION",
  },
];

export const footerContent = {
  eyebrow: "Independent thinking. Engineering ambition.",
  descriptor: "Aerospace research & engineering",
  backToTop: "Back to top",
  copyrightPrefix: "©",
} as const;

export type InvestorReport = {
  id: string;
  title: string;
  period: string;
  href: string;
};

export const investorReports: InvestorReport[] = [
  {
    id: "annual-report-2026",
    title: "2026 Annual Technical & Financial Report",
    period: "FY 2026",
    href: "#contact",
  },
  {
    id: "q3-presentation",
    title: "Q3 Propulsion Milestone Presentation",
    period: "Q3 FY26",
    href: "#contact",
  },
];
