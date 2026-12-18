export type BillingCycle = "monthly" | "one-time";

export interface RetainerPlan {
  id: "launch" | "growth" | "performance" | "enterprise";
  name: string;
  tierLabel: string;
  price: number;
  priceDisplay: string;
  billingLabel: string;
  isOnwards?: boolean;
  isRecommended?: boolean;
  isEnterprise?: boolean;
  idealFor: string;
  primaryObjective: string;
  deliverables: string[];
}

export interface ComparisonRow {
  feature: string;
  launch: string;
  growth: string;
  performance: string;
}

export interface StandalonePackage {
  id: string;
  name: string;
  price: number | null;
  maxPrice?: number;
  priceDisplay: string;
  billing: BillingCycle;
  isOnwards?: boolean;
  isCustom?: boolean;
  summary: string;
}

export interface StandaloneCategory {
  id: string;
  title: string;
  subtitle: string;
  notes?: string;
  packages: StandalonePackage[];
}

export interface EstimatorAddon {
  id: string;
  category:
  | "Video & Editing"
  | "Graphic Design"
  | "Photography & Shoots"
  | "Digital Marketing"
  | "Digital & Technical";
  name: string;
  price: number | null;
  maxPrice?: number;
  priceDisplay: string;
  billing: BillingCycle;
  isOnwards?: boolean;
  isCustom?: boolean;
  isMoreAddon?: boolean;
}

export const WHATSAPP_NUMBER = "918870605033";

export const RETAINER_PLANS: RetainerPlan[] = [
  {
    id: "launch",
    name: "Ryze Launch",
    tierLabel: "DIGITAL PRESENCE",
    price: 19900,
    priceDisplay: "₹19,900",
    billingLabel: "/ month",
    idealFor:
      "Small businesses, boutiques, cafes, homegrown brands, and newly established businesses.",
    primaryObjective:
      "Brand awareness, consistent social media presence, and structured digital identity.",
    deliverables: [
      "5 professionally produced reels",
      "4 original poster designs",
      "8 template-based story creatives",
      "1 planned production shoot",
      "Monthly content calendar",
      "Content scripting and caption writing",
      "Instagram account management",
      "Content scheduling and publishing",
      "Basic hashtag and audience research",
      "Basic enquiry tracking",
      "Monthly performance report",
    ],
  },
  {
    id: "growth",
    name: "Ryze Growth",
    tierLabel: "BUSINESS GROWTH",
    price: 34900,
    priceDisplay: "₹34,900",
    billingLabel: "/ month",
    isRecommended: true,
    idealFor:
      "Growing brands, restaurants, retail outlets, clinics, academies, and service providers.",
    primaryObjective:
      "Increased reach, stronger brand positioning, structured digital growth, and initial paid lead generation.",
    deliverables: [
      "8 professionally produced reels",
      "8 original poster designs",
      "8 template-based story creatives",
      "1 planned batch production shoot",
      "Business and competitor analysis",
      "Dedicated brand marketing framework",
      "Creative direction and scripting",
      "Monthly content calendar",
      "Instagram and Facebook management",
      "Content scheduling and publishing",
      "One agreed Meta advertising campaign: setup & management",
      "Click-to-WhatsApp ads or Meta instant lead forms",
      "Basic lead and enquiry tracking",
      "Campaign optimisation",
      "Monthly business performance report",
    ],
  },
  {
    id: "performance",
    name: "Ryze Performance",
    tierLabel: "LEAD GENERATION & PERFORMANCE MARKETING",
    price: 49900,
    priceDisplay: "₹49,900",
    billingLabel: "/ month onwards",
    isOnwards: true,
    idealFor:
      "Established brands, multi-branch businesses, hospitality brands, healthcare clinics, real estate projects, and high-growth businesses.",
    primaryObjective:
      "Consistent lead generation, footfall growth, targeted customer acquisition, and performance marketing.",
    deliverables: [
      "12 professionally produced reels",
      "8 original poster designs",
      "12 story creatives",
      "2 planned production shoots",
      "Advanced creative direction",
      "Detailed business and competitor audit",
      "Dedicated lead generation strategy",
      "Monthly content and campaign calendar",
      "Instagram and Facebook management",
      "Meta campaign management, up to 3 agreed campaigns",
      "Retargeting campaigns where applicable",
      "Click-to-WhatsApp ad setup and optimisation",
      "Meta instant lead form setup and management",
      "Optional offer / QR tracking (if agreed)",
      "Comment management and basic DM replies",
      "Weekly performance monitoring",
      "Monthly strategy review and performance report",
    ],
  },
  {
    id: "enterprise",
    name: "Ryze Enterprise",
    tierLabel: "STRATEGIC BRAND PARTNERSHIP",
    price: 75000,
    priceDisplay: "₹75,000",
    billingLabel: "/ month onwards",
    isOnwards: true,
    isEnterprise: true,
    idealFor:
      "Large businesses, multi-location brands, retail chains, established organisations, and high-volume campaigns.",
    primaryObjective:
      "Full-scale brand ownership, large-volume content production, multi-campaign management, and strategic consultancy.",
    deliverables: [
      "Customised monthly deliverables tailored to business objectives",
      "Multi-location / multi-product campaign planning",
      "Management of multiple social media platforms",
      "Advanced cinematic production",
      "Dedicated brand marketing framework",
      "Comprehensive lead generation & performance campaigns",
      "Comment management & basic DM replies",
      "Dedicated account coordination",
      "Management-level reviews & custom reporting",
      "Finalised after detailed business requirement analysis",
    ],
  },
];

export const PACKAGE_COMPARISON_ROWS: ComparisonRow[] = [
  { feature: "Reels / month", launch: "5", growth: "8", performance: "12" },
  { feature: "Original posters / month", launch: "4", growth: "8", performance: "8" },
  { feature: "Story creatives / month", launch: "8", growth: "8", performance: "12" },
  { feature: "Planned shoots / month", launch: "1", growth: "1", performance: "2" },
  {
    feature: "Content calendar",
    launch: "Included",
    growth: "Included",
    performance: "Included",
  },
  {
    feature: "Scripting & captions",
    launch: "Included",
    growth: "Included",
    performance: "Included",
  },
  { feature: "Instagram management", launch: "Yes", growth: "Yes", performance: "Yes" },
  { feature: "Facebook management", launch: "—", growth: "Yes", performance: "Yes" },
  {
    feature: "Competitor analysis",
    launch: "Basic",
    growth: "Standard",
    performance: "Detailed",
  },
  {
    feature: "Creative direction",
    launch: "Standard",
    growth: "Standard",
    performance: "Advanced",
  },
  {
    feature: "Meta ad management",
    launch: "Add-on",
    growth: "1 campaign",
    performance: "Up to 3 campaigns",
  },
  {
    feature: "WhatsApp / Meta lead ads",
    launch: "Add-on",
    growth: "Basic",
    performance: "Advanced",
  },
  {
    feature: "Enquiry tracking",
    launch: "Basic",
    growth: "Standard",
    performance: "Advanced",
  },
  {
    feature: "Comment management / DM replies",
    launch: "Yes",
    growth: "Yes",
    performance: "Yes",
  },
  {
    feature: "Retargeting",
    launch: "—",
    growth: "Add-on",
    performance: "Included*",
  },
  {
    feature: "Performance reporting",
    launch: "Monthly",
    growth: "Monthly",
    performance: "Weekly monitoring + monthly",
  },
  { feature: "Revision rounds", launch: "2", growth: "2", performance: "2" },
  {
    feature: "Recommended engagement",
    launch: "3 months",
    growth: "3 months",
    performance: "3 months",
  },
];

export const STANDALONE_CATEGORIES: StandaloneCategory[] = [
  {
    id: "video-editing",
    title: "Video Production & Editing",
    subtitle: "Stand-alone shoot and post-production packages (standard shoots up to 4 hours; reels up to 60s).",
    notes:
      "Commercial / cinematic reels with higher production complexity are quoted separately. Extra shoot time or specialised equipment incurs add-on fees.",
    packages: [
      {
        id: "video-starter",
        name: "Video Starter Pack",
        price: 10900,
        priceDisplay: "₹10,900",
        billing: "one-time",
        summary: "2 reels · 1 shoot",
      },
      {
        id: "video-growth",
        name: "Video Growth Pack",
        price: 17900,
        priceDisplay: "₹17,900",
        billing: "one-time",
        summary: "5 reels · 1 shoot",
      },
      {
        id: "video-pro",
        name: "Video Pro Pack",
        price: 32900,
        priceDisplay: "₹32,900",
        billing: "one-time",
        summary: "8 reels · 1 batch shoot",
      },
      {
        id: "cinematic-bundle",
        name: "Cinematic Production Bundle",
        price: 34900,
        priceDisplay: "₹34,900",
        billing: "one-time",
        summary: "4 cinematic reels · 1 planned shoot",
      },
      {
        id: "editing-essentials",
        name: "Editing Essentials",
        price: 7900,
        priceDisplay: "₹7,900",
        billing: "one-time",
        summary: "4 reels edited from client-provided footage",
      },
      {
        id: "editing-pro",
        name: "Editing Pro",
        price: 14900,
        priceDisplay: "₹14,900",
        billing: "one-time",
        summary: "8 reels edited from client-provided footage",
      },
      {
        id: "editing-enterprise",
        name: "Editing Enterprise",
        price: 21900,
        priceDisplay: "₹21,900",
        billing: "one-time",
        summary: "12 reels edited from client-provided footage",
      },
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic Design Bundles",
    subtitle: "Original campaign-grade posters, stories, and launch visual kits.",
    packages: [
      {
        id: "design-starter",
        name: "Design Starter Pack",
        price: 4500,
        priceDisplay: "₹4,500",
        billing: "one-time",
        summary: "4 original posters",
      },
      {
        id: "design-growth",
        name: "Design Growth Pack",
        price: 8500,
        priceDisplay: "₹8,500",
        billing: "one-time",
        summary: "8 original posters",
      },
      {
        id: "design-pro",
        name: "Design Pro Pack",
        price: 12000,
        priceDisplay: "₹12,000",
        billing: "one-time",
        summary: "12 original posters",
      },
      {
        id: "design-enterprise",
        name: "Design Enterprise Pack",
        price: 19000,
        priceDisplay: "₹19,000",
        billing: "one-time",
        summary: "20 original posters",
      },
      {
        id: "story-bundle",
        name: "Story Creative Bundle",
        price: 3500,
        priceDisplay: "₹3,500",
        billing: "one-time",
        summary: "10 template-based story creatives",
      },
      {
        id: "campaign-bundle",
        name: "Campaign Creative Bundle",
        price: 10900,
        priceDisplay: "₹10,900",
        billing: "one-time",
        summary: "8 original posters + 8 story adaptations",
      },
    ],
  },
  {
    id: "smm",
    title: "Social Media Management",
    subtitle: "Account management using agreed or client-provided content.",
    notes: "Shoot production costs are excluded from pure SMM management tiers.",
    packages: [
      {
        id: "smm-essentials",
        name: "SMM Essentials",
        price: 12900,
        priceDisplay: "₹12,900",
        billing: "monthly",
        summary: "Instagram management",
      },
      {
        id: "smm-growth",
        name: "SMM Growth",
        price: 17900,
        priceDisplay: "₹17,900",
        billing: "monthly",
        summary: "Instagram + Facebook management",
      },
      {
        id: "smm-advanced",
        name: "SMM Advanced",
        price: 24900,
        priceDisplay: "₹24,900",
        billing: "monthly",
        isOnwards: true,
        summary: "Multi-platform management & strategy",
      },
    ],
  },
  {
    id: "performance-ads",
    title: "Performance Marketing",
    subtitle: "Paid acquisition, retargeting, and lead campaign management (ad spend paid separately to Meta/Google).",
    packages: [
      {
        id: "ads-starter",
        name: "Ads Starter",
        price: 10900,
        priceDisplay: "₹10,900",
        billing: "monthly",
        summary: "1 agreed Meta campaign",
      },
      {
        id: "ads-growth",
        name: "Ads Growth",
        price: 19900,
        priceDisplay: "₹19,900",
        billing: "monthly",
        summary: "Up to 3 Meta campaigns",
      },
      {
        id: "ads-lead-gen",
        name: "Lead Generation & Performance",
        price: 29900,
        priceDisplay: "₹29,900",
        billing: "monthly",
        summary: "Lead generation + retargeting",
      },
      {
        id: "ads-advanced",
        name: "Advanced Performance",
        price: 44900,
        priceDisplay: "₹44,900",
        billing: "monthly",
        isOnwards: true,
        summary: "Multi-campaign & multi-location management",
      },
    ],
  },
  {
    id: "branding",
    title: "Brand Identity & Strategy",
    subtitle: "Distinctive identity architecture, visual guidelines, and brand positioning.",
    packages: [
      {
        id: "logo-redesign",
        name: "Logo Redesign",
        price: 5000,
        priceDisplay: "₹5,000",
        billing: "one-time",
        summary: "Refreshed mark, clean vector lockups & export kit",
      },
      {
        id: "pro-logo",
        name: "Professional Logo Design",
        price: 7500,
        priceDisplay: "₹7,500",
        billing: "one-time",
        summary: "Bespoke primary logo from discovery concepts",
      },
      {
        id: "mini-identity",
        name: "Mini Brand Identity Kit",
        price: 15000,
        priceDisplay: "₹15,000",
        billing: "one-time",
        summary: "Logo, colour palette & typography system",
      },
      {
        id: "brand-strategy",
        name: "Brand Strategy & Positioning",
        price: 24900,
        priceDisplay: "₹24,900",
        billing: "one-time",
        summary: "Audience positioning, messaging pillars & narrative framework",
      },
      {
        id: "complete-identity",
        name: "Complete Brand Identity",
        price: 29900,
        priceDisplay: "₹29,900",
        billing: "one-time",
        summary: "Full visual identity system & brand guidelines",
      },
      {
        id: "brand-launch-pack",
        name: "Brand Launch Creative Package",
        price: 39900,
        priceDisplay: "₹39,900",
        billing: "one-time",
        summary: "Identity assets paired with initial launch collateral",
      },
      {
        id: "comprehensive-brand",
        name: "Comprehensive Brand Development",
        price: 59900,
        priceDisplay: "₹59,900",
        billing: "one-time",
        isOnwards: true,
        summary: "End-to-end strategy, identity system & rollout framework",
      },
    ],
  },
  {
    id: "ryze-production",
    title: "Ryze Production (Commercials)",
    subtitle: "High-craft commercial film production, lighting, direction, and post-production.",
    notes:
      "Commercial production timelines range 7–20+ days depending on scope. Custom props, sets, talent, or studio rental billed per requirement.",
    packages: [
      {
        id: "ryze-prod-essential",
        name: "Ryze Production Essential",
        price: 15000,
        priceDisplay: "₹15,000",
        billing: "one-time",
        isOnwards: true,
        summary: "1 concept · 1 location · 15–30s commercial · ≤3 hrs shoot · 2 revisions · 7–10 days",
      },
      {
        id: "ryze-prod-signature",
        name: "Ryze Production Signature",
        price: 30000,
        maxPrice: 50000,
        priceDisplay: "₹30,000 – ₹50,000",
        billing: "one-time",
        isOnwards: true,
        summary: "Concept, storyboard, advanced lighting & colour · ≤2 locations · ≤1 day shoot · 2 revisions · 10–15 days",
      },
      {
        id: "ryze-prod-elite",
        name: "Ryze Production Elite",
        price: 60000,
        maxPrice: 100000,
        priceDisplay: "₹60,000 – ₹1,00,000+",
        billing: "one-time",
        isOnwards: true,
        summary: "Full commercial production, custom crew & multi-cutdown deliverables · 3 revisions",
      },
    ],
  },
];

export const ESTIMATOR_ADDONS: EstimatorAddon[] = [
  // Core frequently selected add-ons (visible immediately)
  {
    id: "addon-extra-platform",
    category: "Digital Marketing",
    name: "Additional social media platform",
    price: 4000,
    priceDisplay: "₹4,000 / mo",
    billing: "monthly",
  },
  {
    id: "addon-meta-ads-starter",
    category: "Digital Marketing",
    name: "Ads Starter (1 agreed Meta campaign)",
    price: 10900,
    priceDisplay: "₹10,900 / mo",
    billing: "monthly",
  },
  {
    id: "addon-extra-meta-campaign",
    category: "Digital Marketing",
    name: "Additional Meta ad campaign",
    price: 4000,
    priceDisplay: "₹4,000 / mo",
    billing: "monthly",
  },
  {
    id: "addon-retargeting",
    category: "Digital Marketing",
    name: "Retargeting campaign setup & management",
    price: 5000,
    priceDisplay: "₹5,000 / mo",
    billing: "monthly",
  },
  {
    id: "addon-gbp",
    category: "Digital Marketing",
    name: "Google Business Profile management",
    price: 5000,
    priceDisplay: "₹5,000 / mo",
    billing: "monthly",
  },
  {
    id: "addon-std-reel-existing",
    category: "Video & Editing",
    name: "Additional standard reel (existing footage)",
    price: 2500,
    priceDisplay: "₹2,500",
    billing: "one-time",
  },
  {
    id: "addon-fresh-reel",
    category: "Video & Editing",
    name: "Fresh production reel (during agreed shoot)",
    price: 5500,
    priceDisplay: "₹5,500 onwards",
    billing: "one-time",
    isOnwards: true,
  },
  {
    id: "addon-cinematic-reel",
    category: "Video & Editing",
    name: "Additional cinematic reel",
    price: 8500,
    priceDisplay: "₹8,500 onwards",
    billing: "one-time",
    isOnwards: true,
  },
  {
    id: "addon-std-poster",
    category: "Graphic Design",
    name: "Standard original poster",
    price: 1200,
    priceDisplay: "₹1,200",
    billing: "one-time",
  },
  {
    id: "addon-premium-poster",
    category: "Graphic Design",
    name: "Premium campaign poster",
    price: 2500,
    priceDisplay: "₹2,500",
    billing: "one-time",
  },
  {
    id: "addon-carousel",
    category: "Graphic Design",
    name: "Carousel post (up to 5 slides)",
    price: 2500,
    priceDisplay: "₹2,500",
    billing: "one-time",
  },
  {
    id: "addon-std-shoot",
    category: "Photography & Shoots",
    name: "Additional standard shoot (up to 4 hours)",
    price: 6000,
    priceDisplay: "₹6,000",
    billing: "one-time",
  },

  // Expandable "More Add-Ons" (complete coverage of PDF pages 8–11)
  {
    id: "addon-full-day-shoot",
    category: "Photography & Shoots",
    name: "Full-day shoot (up to 8 hours)",
    price: 10000,
    priceDisplay: "₹10,000",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-adv-cinematic-shoot",
    category: "Photography & Shoots",
    name: "Advanced cinematic shoot",
    price: 15000,
    priceDisplay: "₹15,000 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-product-photo",
    category: "Photography & Shoots",
    name: "Product photography",
    price: 6000,
    priceDisplay: "₹6,000 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-event-photo",
    category: "Photography & Shoots",
    name: "Event photography",
    price: 8000,
    priceDisplay: "₹8,000 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-event-video",
    category: "Photography & Shoots",
    name: "Event videography",
    price: 12000,
    priceDisplay: "₹12,000 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-extra-shoot-hour",
    category: "Photography & Shoots",
    name: "Additional shoot hour",
    price: 1500,
    priceDisplay: "₹1,500",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-extra-cam-op",
    category: "Photography & Shoots",
    name: "Additional camera operator",
    price: 5000,
    priceDisplay: "₹5,000 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-drone-studio-talent",
    category: "Photography & Shoots",
    name: "Drone / Studio rental / Actors / Outstation shoot",
    price: null,
    priceDisplay: "Custom quotation",
    billing: "one-time",
    isCustom: true,
    isMoreAddon: true,
  },
  {
    id: "addon-basic-edit",
    category: "Video & Editing",
    name: "Basic reel editing",
    price: 1500,
    priceDisplay: "₹1,500",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-pro-edit",
    category: "Video & Editing",
    name: "Professional reel editing",
    price: 2500,
    priceDisplay: "₹2,500",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-cinematic-edit",
    category: "Video & Editing",
    name: "Advanced cinematic editing",
    price: 4500,
    priceDisplay: "₹4,500",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-cutdown",
    category: "Video & Editing",
    name: "Reel cutdown",
    price: 1000,
    priceDisplay: "₹1,000",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-aspect-ratio",
    category: "Video & Editing",
    name: "Video format / aspect ratio adaptation",
    price: 750,
    priceDisplay: "₹750",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-subtitles",
    category: "Video & Editing",
    name: "Subtitles / multi-language adaptation",
    price: 750,
    priceDisplay: "₹750 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-motion-graphics",
    category: "Video & Editing",
    name: "Motion graphics & animated typography",
    price: 5000,
    priceDisplay: "₹5,000 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-voiceover",
    category: "Video & Editing",
    name: "Professional voice-over",
    price: 1500,
    priceDisplay: "₹1,500 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-extra-script",
    category: "Video & Editing",
    name: "Additional script / concept",
    price: 1500,
    priceDisplay: "₹1,500",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-video-revision",
    category: "Video & Editing",
    name: "Additional video revision",
    price: 750,
    maxPrice: 2500,
    priceDisplay: "₹750 – ₹2,500",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-raw-footage",
    category: "Video & Editing",
    name: "Raw footage handover",
    price: 3000,
    priceDisplay: "₹3,000 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-editable-video-files",
    category: "Video & Editing",
    name: "Editable video project files",
    price: null,
    priceDisplay: "Custom quotation",
    billing: "one-time",
    isCustom: true,
    isMoreAddon: true,
  },
  {
    id: "addon-template-story",
    category: "Graphic Design",
    name: "Template story creative",
    price: 400,
    priceDisplay: "₹400",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-original-story",
    category: "Graphic Design",
    name: "Original story creative",
    price: 750,
    priceDisplay: "₹750",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-animated-story",
    category: "Graphic Design",
    name: "Animated story creative",
    price: 1500,
    priceDisplay: "₹1,500",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-extra-carousel-slide",
    category: "Graphic Design",
    name: "Additional carousel slide",
    price: 400,
    priceDisplay: "₹400",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-reel-thumbnail",
    category: "Graphic Design",
    name: "Reel cover / thumbnail",
    price: 500,
    priceDisplay: "₹500",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-banner",
    category: "Graphic Design",
    name: "Banner design",
    price: 1500,
    priceDisplay: "₹1,500",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-flyer",
    category: "Graphic Design",
    name: "Flyer design",
    price: 2000,
    priceDisplay: "₹2,000",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-menu-card",
    category: "Graphic Design",
    name: "Menu card design",
    price: 3500,
    priceDisplay: "₹3,500 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-brochure",
    category: "Graphic Design",
    name: "Brochure design",
    price: 5000,
    priceDisplay: "₹5,000 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-business-card",
    category: "Graphic Design",
    name: "Business card design",
    price: 1000,
    priceDisplay: "₹1,000",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-packaging",
    category: "Graphic Design",
    name: "Packaging design",
    price: 7500,
    priceDisplay: "₹7,500 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-design-revision",
    category: "Graphic Design",
    name: "Additional design revision",
    price: 400,
    priceDisplay: "₹400 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-editable-design",
    category: "Graphic Design",
    name: "Editable source file (per design)",
    price: 750,
    priceDisplay: "₹750 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-click-whatsapp",
    category: "Digital Marketing",
    name: "Click-to-WhatsApp ad setup & optimisation",
    price: 5000,
    priceDisplay: "₹5,000 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-meta-lead-form",
    category: "Digital Marketing",
    name: "Meta instant lead form setup & management",
    price: 3000,
    priceDisplay: "₹3,000",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-google-ads",
    category: "Digital Marketing",
    name: "Google Ads setup & management",
    price: 12000,
    priceDisplay: "₹12,000 / mo onwards",
    billing: "monthly",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-competitor-audit",
    category: "Digital Marketing",
    name: "Competitor & business audit",
    price: 7500,
    priceDisplay: "₹7,500",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-extra-calendar",
    category: "Digital Marketing",
    name: "Additional monthly content calendar",
    price: 4000,
    priceDisplay: "₹4,000",
    billing: "one-time",
    isMoreAddon: true,
  },
  {
    id: "addon-influencer",
    category: "Digital Marketing",
    name: "Influencer identification & coordination",
    price: 5000,
    priceDisplay: "₹5,000 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-seo",
    category: "Digital & Technical",
    name: "Search Engine Optimisation (SEO)",
    price: 15000,
    priceDisplay: "₹15,000 / mo onwards",
    billing: "monthly",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-lead-dashboard",
    category: "Digital & Technical",
    name: "Advanced lead tracking dashboard",
    price: 7500,
    priceDisplay: "₹7,500 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-landing-page",
    category: "Digital & Technical",
    name: "Landing page development",
    price: 12000,
    priceDisplay: "₹12,000 onwards",
    billing: "one-time",
    isOnwards: true,
    isMoreAddon: true,
  },
  {
    id: "addon-website",
    category: "Digital & Technical",
    name: "Full website development",
    price: null,
    priceDisplay: "Custom quotation",
    billing: "one-time",
    isCustom: true,
    isMoreAddon: true,
  },
];

export const WORKING_FRAMEWORK_PHASES = [
  {
    badge: "PREPARATION · 7 DAYS",
    title: "Pre-Launch Setup",
    detail: "Brand discovery, audit, positioning, and shoot planning prior to the first 30-day cycle.",
  },
  {
    badge: "EXECUTION · 30 DAYS PER CYCLE",
    title: "Monthly Production & Growth",
    detail: "Production shoots, editing, design, publishing, and active paid/organic optimisation.",
  },
  {
    badge: "PARTNERSHIP · 3 MONTHS",
    title: "Recommended Strategic Runway",
    detail: "Consistent creative momentum, ad learning stability, and measurable ROI compounding.",
  },
];

export const FRAMEWORK_STEPS = [
  { num: "01", title: "Discover", desc: "Business audit, audience mapping & category benchmarks" },
  { num: "02", title: "Strategise", desc: "Content pillars, campaign architecture & funnel plan" },
  { num: "03", title: "Create", desc: "Scripting, production shoots, editing & visual design" },
  { num: "04", title: "Execute", desc: "Publishing cadence, Meta campaigns & lead routing" },
  { num: "05", title: "Analyse & Optimise", desc: "Weekly tracking, insights & creative iteration" },
];

export const INCLUSIONS_LIST = [
  "Monthly content planning, creative direction & scripting",
  "Scheduled studio or on-location production within agreed cycle",
  "Graphic design & video post-production with up to 2 revision rounds",
  "Social scheduling, caption copywriting & community basics",
  "Campaign setup, audience configuration & monthly reporting",
];

export const EXCLUSIONS_LIST = [
  "Paid ad spend paid directly to Meta / Google (₹10,000–₹50,000/mo recommended)",
  "Printing, packaging production, physical props, sets, or actor/influencer fees",
  "Studio rental, specialised equipment (drone/cinema rigs), & outstation travel/stay",
  "Full website development & domain/hosting subscriptions unless scoped separately",
  "Applicable GST on all service invoices & third-party software licences",
];

export const COMMERCIAL_TERMS = [
  {
    title: "Payment Milestones",
    detail:
      "Monthly retainers: 100% advance prior to cycle start. One-time projects: 50% advance, 50% on delivery. Commercial films: 50% / 30% / 20%.",
  },
  {
    title: "Onboarding & Cycles",
    detail:
      "One-time ₹5,000 onboarding fee applies (eligible for waiver on approved 3-month commitments). The initial 7-day preparation phase runs before the first 30-day cycle.",
  },
  {
    title: "Approvals & Revisions",
    detail:
      "Up to 2 revision rounds per deliverable; client feedback within 2 working days keeps schedules on track. Shoot reschedules require 48-hour prior notice.",
  },
  {
    title: "Urgent Turnaround & Validity",
    detail:
      "Expedited delivery incurs a 25%–50% surcharge based on timeline constraints. All issued quotations remain valid for 7 calendar days.",
  },
];

export const PERFORMANCE_DISCLAIMER =
  "Ryzeworks commits to strategic planning, high-craft creative execution, and active campaign optimisation. Paid media outcomes, lead quality, conversion volume, and organic reach remain subject to platform algorithms, market seasonality, product/pricing competitiveness, client responsiveness, and allocated advertising budgets. No specific revenue or guaranteed lead-count outcome is represented outside written commercial SLAs.";
