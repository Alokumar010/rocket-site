export interface NavigationLink {
  readonly label: string;
  readonly href: string;
}

export interface VehicleSpecification {
  readonly label: string;
  readonly value: string;
}

export interface HeroContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly specifications: readonly VehicleSpecification[];
  readonly scrollLabel: string;
}

export interface RocketFeature {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly actionLabel?: string;
  readonly actionTarget?: string;
  readonly side: "left" | "right";
}

export interface InvestorReport {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  /** Set to a local public asset path when the PDF is supplied. */
  readonly href: string | null;
}

export interface NewsCard {
  readonly id: string;
  readonly category: string;
  readonly title: string;
  readonly dateLabel: string;
  /** Set to a local /public asset path when approved imagery is supplied. */
  readonly imagePath: string | null;
  readonly href: string;
}

export interface WebsiteContent {
  readonly brand: {
    readonly name: string;
    readonly monogram: string;
  };
  readonly navigation: {
    readonly left: readonly NavigationLink[];
    readonly right: readonly NavigationLink[];
    readonly footer: readonly NavigationLink[];
  };
  readonly hero: HeroContent;
  readonly rocketFeatures: readonly RocketFeature[];
  readonly investor: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly reports: readonly InvestorReport[];
  };
  readonly news: {
    readonly title: string;
    readonly description: string;
    readonly readMoreLabel: string;
    readonly cards: readonly NewsCard[];
  };
  readonly launchCta: {
    readonly title: string;
    readonly description: string;
    readonly buttonLabel: string;
  };
}
