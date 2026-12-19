import { Service, Project, CaseStudy, Testimonial, Article } from "@/types";

export const SERVICES_DATA: Service[] = [
  {
    id: "svc-video-production",
    num: "01",
    slug: "video-production",
    name: "Video Production",
    bgImage: "/images/services/video-production.png",
    tagline: "Content that brings your brand to life.",
    group: "Experiences",
    category: "Production",
    icon: "Video",
    description:
      "We produce high-quality short-form and long-form videos—from Reels and Shorts to YouTube and business content—covering everything from planning and shooting to editing and final delivery.",
    problem: "Inconsistent or low-quality video communication",
    targetClients: "Brands and businesses needing short- or long-form video",
    approach: "Align the work with brand objectives, audience and agreed scope.",
    process: [
      "Brief and planning",
      "Scripting and shoot preparation",
      "Filming",
      "Editing and delivery"
    ],
    deliverables: [
      "Reels",
      "Shorts",
      "YouTube videos",
      "Business videos"
    ],
    ctaText: "Discuss Your Project",
    ctaHref: "/contact"
  },
  {
    id: "svc-social-media-handling",
    num: "02",
    slug: "social-media-handling",
    name: "Social Media Handling",
    bgImage: "/images/services/social-media-handling.png",
    tagline: "We keep your social presence active and consistent.",
    group: "Marketing",
    category: "Publishing",
    icon: "Share2",
    description:
      "We manage the publishing side of your social media by scheduling and posting your content across the agreed platforms, while handling captions, hashtags and content coordination.",
    problem: "Irregular posting and fragmented content coordination",
    targetClients: "Brands with content ready for publishing",
    approach: "Align the work with brand objectives, audience and agreed scope.",
    process: [
      "Platform alignment",
      "Calendar and captions",
      "Scheduling",
      "Publishing and coordination"
    ],
    deliverables: [
      "Publishing calendar",
      "Captions",
      "Hashtags",
      "Scheduled posts"
    ],
    ctaText: "Discuss Your Project",
    ctaHref: "/contact"
  },
  {
    id: "svc-branding",
    num: "03",
    slug: "branding",
    name: "Branding",
    bgImage: "/images/services/branding.png",
    tagline: "Build a brand people remember.",
    group: "Brand + Creative",
    category: "Brand strategy",
    icon: "Sparkles",
    description:
      "We create meaningful brand identities that bring together strategy, positioning, messaging and visual identity—helping your brand establish a distinct and consistent presence.",
    problem: "Unclear positioning or inconsistent identity",
    targetClients: "New and established brands",
    approach: "Align the work with brand objectives, audience and agreed scope.",
    process: [
      "Discovery",
      "Positioning and messaging",
      "Visual identity",
      "Guidelines"
    ],
    deliverables: [
      "Positioning",
      "Messaging",
      "Visual identity",
      "Brand guidelines"
    ],
    ctaText: "Discuss Your Project",
    ctaHref: "/contact"
  },
  {
    id: "svc-creative-design",
    num: "04",
    slug: "creative-design",
    name: "Creative & Design",
    bgImage: "/images/services/creative-design.png",
    tagline: "Ideas turned into compelling visuals.",
    group: "Brand + Creative",
    category: "Design",
    icon: "PenTool",
    description:
      "From social media creatives and posters to brochures, menus, standees, packaging and other digital or print assets, we design visuals that communicate your brand effectively.",
    problem: "Inconsistent or ineffective visual communication",
    targetClients: "Brands needing digital or print assets",
    approach: "Align the work with brand objectives, audience and agreed scope.",
    process: [
      "Brief",
      "Concept",
      "Design",
      "Review and delivery"
    ],
    deliverables: [
      "Posters",
      "Social creatives",
      "Brochures & Menus",
      "Standees & Packaging designs"
    ],
    ctaText: "Discuss Your Project",
    ctaHref: "/contact"
  },
  {
    id: "svc-influencer-marketing",
    num: "05",
    slug: "influencer-marketing",
    name: "Influencer Marketing",
    bgImage: "/images/services/influencer-marketing.png",
    tagline: "The right creators. The right audience. The right execution.",
    group: "Marketing",
    category: "Creator marketing",
    icon: "Users",
    description:
      "We connect brands with relevant influencers, negotiate collaborations, coordinate creators and manage the campaign from start to finish—so you don't have to chase or coordinate multiple people.",
    problem: "Difficulty finding and coordinating relevant creators",
    targetClients: "Brands seeking creator-led reach",
    approach: "Align the work with brand objectives, audience and agreed scope.",
    process: [
      "Creator selection",
      "Negotiation",
      "Campaign coordination",
      "Delivery review"
    ],
    deliverables: [
      "Creator shortlist",
      "Collaboration coordination",
      "Campaign tracking"
    ],
    ctaText: "Discuss Your Project",
    ctaHref: "/contact"
  },
  {
    id: "svc-performance-marketing",
    num: "06",
    slug: "performance-marketing",
    name: "Performance Marketing",
    bgImage: "/images/services/performance-marketing.png",
    tagline: "Turn attention into measurable results.",
    group: "Marketing",
    category: "Paid media",
    icon: "TrendingUp",
    description:
      "We plan, launch and optimise paid campaigns across platforms such as Meta and Google, focusing on meaningful outcomes like leads, enquiries, sales and customer acquisition.",
    problem: "Need for qualified leads, enquiries or sales",
    targetClients: "Businesses seeking customer acquisition",
    approach: "Align the work with brand objectives, audience and agreed scope.",
    process: [
      "Goal setting",
      "Campaign planning",
      "Launch",
      "Optimisation and reporting"
    ],
    deliverables: [
      "Meta campaign setup",
      "Google campaign setup",
      "Optimisation and reports"
    ],
    ctaText: "Discuss Your Project",
    ctaHref: "/contact"
  },
  {
    id: "svc-website-building",
    num: "07",
    slug: "website-building",
    name: "Website Building",
    bgImage: "/images/services/website-building.png",
    tagline: "Your digital home, built to work for your brand.",
    group: "Technology",
    category: "Web development",
    icon: "Code2",
    description:
      "We design and build responsive, user-friendly websites for businesses—from landing pages and company websites to e-commerce and custom web experiences.",
    problem: "Outdated or missing digital presence",
    targetClients: "Businesses needing websites or online stores",
    approach: "Align the work with brand objectives, audience and agreed scope.",
    process: [
      "Requirements",
      "Design",
      "Development",
      "Testing and handover"
    ],
    deliverables: [
      "Landing pages",
      "Company websites",
      "E-commerce",
      "Custom web experiences"
    ],
    ctaText: "Discuss Your Project",
    ctaHref: "/contact"
  },
  {
    id: "svc-ad-films",
    num: "08",
    slug: "ad-films-commercial-production",
    name: "Ad Films & Commercial Cinematic Production",
    bgImage: "/images/services/ad-films-commercial-production.png",
    tagline: "Big ideas deserve cinematic execution.",
    group: "Experiences",
    category: "Commercial production",
    icon: "Clapperboard",
    description:
      "We conceptualise and produce commercial films that combine storytelling, visual direction and professional production to create memorable advertising content for brands.",
    problem: "Need for memorable advertising films",
    targetClients: "Brands launching products or campaigns",
    approach: "Align the work with brand objectives, audience and agreed scope.",
    process: [
      "Concept",
      "Pre-production",
      "Shoot",
      "Post-production"
    ],
    deliverables: [
      "Commercial films",
      "Ad films",
      "Agreed final cuts"
    ],
    ctaText: "Discuss Your Project",
    ctaHref: "/contact"
  },
  {
    id: "svc-creative-strategy-campaign",
    num: "09",
    slug: "creative-strategy-campaign",
    name: "Creative Strategy & Campaign",
    bgImage: "/images/services/creative-strategy-campaign.png",
    tagline: "One powerful idea. An entire campaign built around it.",
    group: "Strategy",
    category: "Campaign strategy",
    icon: "Target",
    description:
      "We develop campaign concepts rooted in strategy and audience insight, then turn the core idea into a complete creative direction and, when required, take care of the execution from concept to completion.",
    problem: "Disconnected campaign ideas and execution",
    targetClients: "Brands planning launches or campaigns",
    approach: "Align the work with brand objectives, audience and agreed scope.",
    process: [
      "Audience insight",
      "Concept",
      "Creative direction",
      "Execution as agreed"
    ],
    deliverables: [
      "Campaign concept",
      "Creative direction",
      "Execution plan"
    ],
    ctaText: "Discuss Your Project",
    ctaHref: "/contact"
  },
  {
    id: "svc-social-media-content-creation",
    num: "10",
    slug: "social-media-content-creation",
    name: "Social Media Content Creation",
    bgImage: "/images/services/social-media-content-creation.png",
    tagline: "Consistent content with a clear creative direction.",
    group: "Brand + Creative",
    category: "Content creation",
    icon: "Layers",
    description:
      "We create platform-ready social content for brands, including Reels, posts, carousels, stories and other content formats—built around your brand, audience and communication goals.",
    problem: "Inconsistent social content and creative direction",
    targetClients: "Brands needing platform-ready content",
    approach: "Align the work with brand objectives, audience and agreed scope.",
    process: [
      "Brand and audience brief",
      "Content planning",
      "Creation",
      "Review and delivery"
    ],
    deliverables: [
      "Reels",
      "Posts",
      "Carousels",
      "Stories"
    ],
    ctaText: "Discuss Your Project",
    ctaHref: "/contact"
  }
];

export const RYZE_CATALOGUE_10_SERVICES = SERVICES_DATA;

export const TARGET_INDUSTRIES = [
  { name: "Food & Hospitality", desc: "Restaurants, cafés, cloud kitchens and food brands." },
  { name: "Beauty & Lifestyle", desc: "Salons, beauty studios, wellness and lifestyle brands." },
  { name: "Fashion & Retail", desc: "Boutiques, couture labels, clothing and jewellery brands." },
  { name: "Professional Services", desc: "Consultants, educational institutions and service-based businesses." },
  { name: "Technology & SaaS", desc: "Technology companies and emerging digital businesses." },
  { name: "Architecture & Interior Design", desc: "Architects, interior studios and design-led businesses." }
];

export const KEY_DIFFERENTIATORS = [
  {
    num: "01",
    title: "Strategy Before Creation",
    desc: "We understand the business, its positioning, audience and objectives before developing creative concepts and marketing strategies."
  },
  {
    num: "02",
    title: "Branding With Intention",
    desc: "We create cohesive brand identities and communication systems that establish recognition, differentiation and a consistent market presence."
  },
  {
    num: "03",
    title: "Cinematic Creative Excellence",
    desc: "We bring a high-end visual storytelling approach to content production, combining creative direction, cinematography, editing and visual design to produce compelling brand experiences."
  },
  {
    num: "04",
    title: "Content That Serves a Purpose",
    desc: "Every content strategy is developed around brand objectives, audience behaviour, communication goals and business outcomes rather than simply maintaining posting frequency."
  },
  {
    num: "05",
    title: "Marketing That Moves Business",
    desc: "We connect brand awareness and audience engagement with lead generation, enquiries and customer acquisition through strategic marketing and campaign execution."
  },
  {
    num: "06",
    title: "Creativity Meets Commercial Thinking",
    desc: "We balance creative excellence with business objectives, ensuring that the work we produce contributes to both brand value and business growth."
  }
];

export const TRUSTED_CLIENTS: Array<{
  name: string;
  label: string;
  industry: string;
  logoStyle: string;
  logoUrl?: string;
}> = [
  {
    name: "Velve",
    label: "Velve unisex salon",
    industry: "Beauty & Salon",
    logoStyle: "font-semibold tracking-wide",
    logoUrl: "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/velve/logo.png",
  },
  {
    name: "Eththisai",
    label: "Eththisai",
    industry: "Community & Events",
    logoStyle: "font-bold tracking-tight",
    logoUrl: "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/eththisai/logo.png",
  },
  { name: "Happy Break", label: "Happy Break", industry: "Food & Hospitality", logoStyle: "font-black tracking-normal" },
  { name: "Hair Mechanix", label: "Hair Mechanix", industry: "Beauty & Grooming", logoStyle: "font-mono uppercase tracking-wider" },
  { name: "SAS Fitness", label: "SAS Fitness", industry: "Fitness & Wellness", logoStyle: "font-black tracking-wider uppercase" },
  { name: "Reybha Couture", label: "Reybha Couture", industry: "Fashion & Couture", logoStyle: "font-serif tracking-widest uppercase font-bold" },
  { name: "MRL solutions", label: "MRL solutions", industry: "Professional Solutions", logoStyle: "font-mono tracking-tight" },
  { name: "Sri Pragyaa CA institute", label: "Sri Pragyaa CA institute", industry: "Education", logoStyle: "font-semibold tracking-wide" },
  {
    name: "Narchuvai foods",
    label: "Narchuvai foods",
    industry: "Food & Consumer Products",
    logoStyle: "font-serif font-bold tracking-normal",
    logoUrl: "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/narchuvai/logo.png",
  },
  { name: "Studio madras", label: "Studio madras", industry: "Architecture & Design", logoStyle: "font-mono tracking-widest uppercase" },
  { name: "Nostic", label: "Nostic Natural Fruit Ice Cream", industry: "Food & Consumer Products", logoStyle: "font-black tracking-wide uppercase" },
  { name: "Vazhiyoram", label: "Vazhiyoram", industry: "Food & Hospitality", logoStyle: "font-serif tracking-widest uppercase font-bold" }
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "project-narchuvai-foods",
    slug: "narchuvai-foods",
    title: "Narchuvai Foods",
    client: "Narchuvai Foods",
    category: "Brand Strategy, Content & Production",
    industry: "Food & Consumer Products",
    description:
      "Ryzeworks partnered with Narchuvai to strengthen its digital brand presence by blending authentic Chettinad heritage with contemporary storytelling—communicating product authenticity, building consumer trust and driving demand.",
    heroImage: "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/narchuvai/hero.webp",
    gallery: [
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/narchuvai/hero.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/narchuvai/poster-1.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/narchuvai/poster-2.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/narchuvai/reel-1.mp4",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/narchuvai/reel-2.mp4"
    ],
    tags: [
      "Brand Strategy & Positioning",
      "Market & Competitor Research",
      "Content Strategy & Planning",
      "Creative Direction",
      "Scriptwriting & Storytelling",
      "Video Production & Editing",
      "Graphic Design",
      "Social Media Management",
      "Digital Marketing & Campaign Strategy"
    ],
    isFeatured: true,
    linkText: "Food & Heritage →"
  },
  {
    id: "project-sri-pragyaa",
    slug: "sri-pragyaa",
    title: "Sri Pragyaa",
    client: "Sri Pragyaa CA Institute",
    category: "Storytelling & Content Planning",
    industry: "Education",
    description:
      "Communicating founder philosophy, academy identity and aspirant-focused CA and CMA coaching education through structured storytelling scripts and content planning.",
    heroImage: "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/sri-pragyaa/hero.webp",
    gallery: [
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/sri-pragyaa/reel-1.mp4",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/sri-pragyaa/reel-2.mp4"
    ],
    tags: ["Storytelling Scripts", "Content Planning", "Education Brand"],
    isFeatured: true,
    linkText: "Education →"
  },
  {
    id: "project-eththisai",
    slug: "eththisai",
    title: "Eththisai",
    client: "Eththisai",
    category: "Social Content & Event Communication",
    industry: "Community & Events",
    description:
      "Communicating a global Tamil community and event initiatives through cohesive social content and structured event communication planning.",
    heroImage: "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/eththisai/hero.webp",
    gallery: [
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/eththisai/hero.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/eththisai/carousel-02.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/eththisai/carousel-03.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/eththisai/carousel-04.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/eththisai/poster-voice.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/eththisai/poster-teachers-day.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/eththisai/reel-1.mp4"
    ],
    tags: ["Social Content", "Event Communication", "Community"],
    isFeatured: true,
    linkText: "Community →"
  },
  {
    id: "project-cibb",
    slug: "china-india-business-bridge",
    title: "China India Business Bridge (CIBB)",
    client: "China India Business Bridge (CIBB)",
    category: "Reel, Post & Story Planning",
    industry: "Business Community",
    description:
      "Communicating community value and cross-border business-related content through structured Reel, post and story planning.",
    heroImage: "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/cibb/hero.webp",
    gallery: [
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/cibb/reel-1.mp4",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/cibb/reel-2.mp4",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/cibb/reel-3.mp4"
    ],
    tags: ["Reel Planning", "Video Reels", "Content Strategy", "Business Community"],
    isFeatured: true,
    linkText: "Business Community →"
  },
  {
    id: "project-nostic",
    slug: "nostic",
    title: "Nostic",
    client: "Nostic",
    category: "Creative Direction & Brand Campaigns",
    industry: "Food & Consumer Products",
    description:
      "Full creative ownership for Nostic Natural Fruit Ice Cream—turning real-life dessert moments and bold visual concepts into playful social posters and campaign storytelling.",
    heroImage: "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/nostic/cover.webp",
    gallery: [
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/nostic/cover.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/nostic/slide-2.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/nostic/slide-3.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/nostic/slide-4.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/nostic/slide-5.webp"
    ],
    tags: ["Creative Direction", "Poster Design", "Campaign Strategy", "Visual Storytelling"],
    isFeatured: true,
    linkText: "Food & Ice Cream →"
  },
  {
    id: "project-vazhiyoram",
    slug: "vazhiyoram",
    title: "Vazhiyoram",
    client: "Vazhiyoram",
    category: "Food Direction, Poster Design & Production",
    industry: "Food & Hospitality",
    description:
      "Strategy, design, and food direction under one roof for Vazhiyoram—crafted seasonal celebrations and dish-led campaign posters capturing Kerala culinary soul and flavour.",
    heroImage: "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/vazhiyoram/cover.webp",
    gallery: [
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/vazhiyoram/cover.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/vazhiyoram/slide-1.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/vazhiyoram/slide-2.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/vazhiyoram/slide-3.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/vazhiyoram/slide-4.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/vazhiyoram/last-slide.webp"
    ],
    tags: ["Creative Direction", "Food Direction", "Poster Design", "Seasonal Campaigns"],
    isFeatured: true,
    linkText: "Food & Hospitality →"
  },
  {
    id: "project-happy-break",
    slug: "happy-break",
    title: "Happy Break",
    client: "Happy Break",
    category: "Brand Launch, Poster Design & Visual Storytelling",
    industry: "Food & Hospitality",
    description:
      "Visual launch storytelling, editorial print concepts, menu design, and social campaign posters crafted for Happy Break—introducing Chennai's fresh, wholesome breakfast bowls with clean visual wit and appetite appeal.",
    heroImage: "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/happy-break/hero.webp",
    gallery: [
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/happy-break/hero.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/happy-break/poster-newspaper.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/happy-break/poster-menu.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/happy-break/poster-sweet-corn.webp",
      "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/happy-break/poster-xoxo.webp"
    ],
    tags: ["Brand Launch Creatives", "Poster Design", "Menu Design", "Visual Storytelling", "Social Media Assets"],
    isFeatured: true,
    linkText: "Food & Hospitality →"
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs-narchuvai-foods",
    slug: "narchuvai-foods-heritage-storytelling",
    client: "Narchuvai Foods",
    title: "Narchuvai Foods — Translating heritage into contemporary food storytelling.",
    headline: "Connecting Chettinad Culinary Heritage with Modern Consumers",
    challenge:
      "Communicate authentic Chettinad-inspired heritage, product appeal (ghee, millet laddoos and health mix) and everyday relevance in social-first formats.",
    strategy:
      "Proposed content pillars around heritage, product preparation, ingredient storytelling and everyday consumption paired with short-form video concepts built on a clear narrative.",
    execution:
      "Discovery → content planning → scripting → shoot → edit → publishing.",
    results:
      "Draft narrative for a project in progress — verified campaign performance metrics will be published upon completion.",
    accentColor: "from-amber-950/50 via-purple-950/30 to-slate-950/80",
    image: "https://diyoninzfyssssgtypos.supabase.co/storage/v1/object/public/media/narchuvai/hero.webp",
    tag: "Food & Consumer Products · In Progress"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [];

export const INSIGHT_CATEGORIES = [
  "ALL",
  "BRANDING",
  "BUSINESS GROWTH",
  "CREATIVE & DESIGN",
  "DIGITAL MARKETING",
  "CONTENT STRATEGY"
] as const;

export const ARTICLES_DATA: Article[] = [
  {
    id: "art-consistent-posting",
    slug: "why-a-brand-needs-more-than-consistent-posting",
    title: "Why a brand needs more than consistent posting",
    category: "BRANDING",
    readTime: "1 min read",
    summary:
      "A consistent posting schedule can keep a business visible, but visibility alone does not explain why customers should choose it.",
    content:
      "A consistent posting schedule can keep a business visible, but visibility alone does not explain why customers should choose it.\n\nStart with the audience, the problem the business solves and the promise it can deliver. Translate those decisions into messaging, visual identity and content pillars. Then measure whether the audience understands the offer and takes the intended next step.\n\nConsistency works best when it reinforces a clear position.",
    tags: ["Branding", "Business Growth"],
    coverImage: "/images/insights/branding.jpg",
    publishedAt: "2026-12-01"
  },
  {
    id: "art-content-objectives",
    slug: "designing-content-around-business-objectives",
    title: "Designing content around business objectives",
    category: "CONTENT STRATEGY",
    readTime: "1 min read",
    summary:
      "Before producing a reel or graphic, identify what it should achieve.",
    content:
      "Before producing a reel or graphic, identify what it should achieve. Awareness content introduces a problem or idea; consideration content explains value and answers objections; conversion content makes the next step clear.\n\nA balanced content plan connects these stages rather than treating every post as a sales pitch. Review performance against the purpose of each piece and use the findings to improve the next cycle.",
    tags: ["Content Strategy", "Business Growth"],
    coverImage: "/images/insights/content-strategy.jpg",
    publishedAt: "2026-12-01"
  },
  {
    id: "art-useful-website-asset",
    slug: "what-makes-a-website-a-useful-business-asset",
    title: "What makes a website a useful business asset?",
    category: "DIGITAL MARKETING",
    readTime: "1 min read",
    summary:
      "A useful website helps visitors understand what a company does, whether it can solve their problem and how to get in touch.",
    content:
      "A useful website helps visitors understand what a company does, whether it can solve their problem and how to get in touch.\n\nClear service pages, relevant proof, accessible navigation and a simple enquiry process matter more than decorative complexity. Define the desired visitor action before designing the page, then measure whether users can complete it. A website should evolve as the business learns more about its customers.",
    tags: ["Digital Marketing", "Business Growth"],
    coverImage: "/images/insights/digital-marketing.jpg",
    publishedAt: "2026-12-01"
  }
];

export interface SRSCareerRoleDetail {
  slug: string;
  title: string;
  department: string;
  location: string;
  employment_type: string;
  requiredSkills: string;
  responsibilities: string;
  preferredSkills: string;
}

export const SRS_CAREER_ROLES: SRSCareerRoleDetail[] = [
  {
    slug: "business-development-executive",
    title: "Business Development Executive",
    department: "Sales",
    location: "Chennai",
    employment_type: "Full-time",
    requiredSkills: "Prospecting, communication, negotiation, CRM discipline",
    responsibilities: "Generate leads, qualify opportunities, conduct outreach, follow up and close agreed scopes.",
    preferredSkills: "Relevant portfolio or practical work samples."
  },
  {
    slug: "video-editor",
    title: "Video Editor",
    department: "Creative",
    location: "Chennai",
    employment_type: "Full-time",
    requiredSkills: "Editing, storytelling, pacing, sound and color fundamentals",
    responsibilities: "Edit short-form and brand videos, manage revisions and deliver files on schedule.",
    preferredSkills: "Relevant portfolio or practical work samples."
  },
  {
    slug: "graphic-designer",
    title: "Graphic Designer",
    department: "Creative",
    location: "Chennai",
    employment_type: "Full-time",
    requiredSkills: "Typography, layout, brand systems and design software",
    responsibilities: "Create brand-aligned campaign and social assets; maintain consistency.",
    preferredSkills: "Relevant portfolio or practical work samples."
  },
  {
    slug: "content-writer",
    title: "Content Writer",
    department: "Marketing / Creative",
    location: "Chennai",
    employment_type: "Full-time",
    requiredSkills: "Research, copywriting, scripting and audience understanding",
    responsibilities: "Develop content concepts, scripts, captions and campaign messaging.",
    preferredSkills: "Relevant portfolio or practical work samples."
  }
];

export const CAREERS_APPLICATION_STEPS = [
  "Submit CV and portfolio where applicable",
  "Initial screening",
  "Role-specific assessment / interview",
  "Final discussion and written offer"
];

export const PARTNERSHIP_INFO = {
  intro:
    "We welcome collaborations with creative professionals, production partners, technology teams and businesses that share our commitment to quality and meaningful outcomes.",
  types: [
    "Creative & production collaboration",
    "Technology delivery",
    "Strategic referrals",
    "Project partnerships"
  ],
  eligibility:
    "Relevant expertise, reliable delivery, ethical practices and alignment with project requirements.",
  benefits:
    "Opportunities for collaborative projects and complementary expertise; no guaranteed referrals or revenue.",
  process: [
    "Submit enquiry",
    "Capability review",
    "Discussion",
    "Agreed scope and written terms"
  ],
  ctaText: "Explore a Partnership",
  ctaHref: "/contact?type=partnership"
};

export const FOOTER_COLUMNS = [
  {
    title: "SERVICES",
    links: [
      { label: "Video Production", href: "/services/video-production" },
      { label: "Branding", href: "/services/branding" },
      { label: "Creative & Design", href: "/services/creative-design" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
      { label: "Website Building", href: "/services/website-building" },
      { label: "All 10 Services", href: "/services" }
    ]
  },
  {
    title: "WORK",
    links: [
      { label: "Projects", href: "/projects" },
      { label: "Case Studies", href: "/case-studies" }
    ]
  },
  {
    title: "INSIGHTS",
    links: [
      { label: "Articles", href: "/insights" }
    ]
  },
  {
    title: "PARTNERS",
    links: [
      { label: "Partnerships", href: "/partners" },
      { label: "Start a Project", href: "/contact" }
    ]
  }
];

export const SITE_CONTACT = {
  name: "Ryzeworks",
  parentCompany: "AINTRIX Global Pvt. Ltd.",
  tagline: "Vision Into Influence. Creativity Into Distinction.",
  yearEstablished: 2025,
  director: "Shanmuga Priya G",
  directorRole: "Director, CEO",
  email: "teamryzeworks@gmail.com",
  phone: "+91 88706 05033",
  rawPhone: "8870605033",
  address: "93/50, Ramakrishna Mutt Rd, Mandaveli, Chennai – 600028, Tamil Nadu, India",
  location: "Chennai, Tamil Nadu, India",
  googleMapsUrl: "https://www.google.com/maps?cid=10264664088121658731",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.104020824405!2d80.26388817491926!3d13.029047387291527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52678c4a3ab841%3A0x8e73699a87334d6b!2sRyzeworks!5e0!3m2!1sen!2sin!4v1797499056424!5m2!1sen!2sin",
  brandColors: "Bluish purple, black and white",
  positioning:
    "Ryzeworks is a creative partner for businesses ready to build a distinctive brand and grow with purpose.",
  shortDescription:
    "Ryzeworks is a creative branding and marketing company that transforms business visions into distinctive, memorable brands. Through strategic branding, purposeful content, compelling visual storytelling and insight-driven marketing, we help businesses establish a powerful identity, stand apart in their markets and create lasting impressions.",
  detailedDescription:
    "Ryzeworks is a creative branding and marketing company built on the belief that every brand deserves to be distinctive, meaningful and impossible to overlook. We bring together strategic thinking, creative direction, brand development, content strategy, premium visual production and marketing expertise to transform business visions into compelling brand experiences. Our approach goes beyond conventional content creation. We understand a brand's vision, positioning, audience and market before developing the creative and marketing strategies that bring its identity to life. From building cohesive brand identities and developing purposeful content strategies to producing cinematic-quality visual content, executing marketing campaigns and strengthening digital presence, we ensure every creative output serves a larger brand objective. We believe exceptional branding is not simply about looking good. It is about creating recognition, establishing trust, shaping perception and building a connection that lasts. At Ryzeworks, we bring together people, ideas and creativity to challenge conventions, raise creative standards and build brands that command attention and distinction.",
  autoReply:
    "Thank you for reaching out to Ryzeworks. We have received your enquiry and our team will be in touch to discuss your requirements."
};
