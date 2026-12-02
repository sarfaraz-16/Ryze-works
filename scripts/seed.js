const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

const envPath = path.resolve(__dirname, "../.env.local");
const envContent = fs.readFileSync(envPath, "utf8");
const env = {};
envContent.split("\n").forEach((l) => {
  const p = l.split("=");
  if (p.length >= 2) env[p[0].trim()] = p.slice(1).join("=").trim();
});

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false }
});

const SERVICES = [
  {
    slug: "video-production",
    name: "Video Production",
    tagline: "Content that brings your brand to life.",
    group_name: "Experiences",
    description:
      "We produce high-quality short-form and long-form videos—from Reels and Shorts to YouTube and business content—covering everything from planning and shooting to editing and final delivery.",
    deliverables: ["Reels", "Shorts", "YouTube videos", "Business videos"],
    icon: "Video",
    display_order: 1,
    status: "published"
  },
  {
    slug: "social-media-handling",
    name: "Social Media Handling",
    tagline: "We keep your social presence active and consistent.",
    group_name: "Marketing",
    description:
      "We manage the publishing side of your social media by scheduling and posting your content across the agreed platforms, while handling captions, hashtags and content coordination.",
    deliverables: ["Publishing calendar", "Captions", "Hashtags", "Scheduled posts"],
    icon: "Share2",
    display_order: 2,
    status: "published"
  },
  {
    slug: "branding",
    name: "Branding",
    tagline: "Build a brand people remember.",
    group_name: "Brand + Creative",
    description:
      "We create meaningful brand identities that bring together strategy, positioning, messaging and visual identity—helping your brand establish a distinct and consistent presence.",
    deliverables: ["Positioning", "Messaging", "Visual identity", "Brand guidelines"],
    icon: "Sparkles",
    display_order: 3,
    status: "published"
  },
  {
    slug: "creative-design",
    name: "Creative & Design",
    tagline: "Ideas turned into compelling visuals.",
    group_name: "Brand + Creative",
    description:
      "From social media creatives and posters to brochures, menus, standees, packaging and other digital or print assets, we design visuals that communicate your brand effectively.",
    deliverables: ["Posters", "Social creatives", "Brochures & Menus", "Standees & Packaging designs"],
    icon: "PenTool",
    display_order: 4,
    status: "published"
  },
  {
    slug: "influencer-marketing",
    name: "Influencer Marketing",
    tagline: "The right creators. The right audience. The right execution.",
    group_name: "Marketing",
    description:
      "We connect brands with relevant influencers, negotiate collaborations, coordinate creators and manage the campaign from start to finish—so you don't have to chase or coordinate multiple people.",
    deliverables: ["Creator shortlist", "Collaboration coordination", "Campaign tracking"],
    icon: "Users",
    display_order: 5,
    status: "published"
  },
  {
    slug: "performance-marketing",
    name: "Performance Marketing",
    tagline: "Turn attention into measurable results.",
    group_name: "Marketing",
    description:
      "We plan, launch and optimise paid campaigns across platforms such as Meta and Google, focusing on meaningful outcomes like leads, enquiries, sales and customer acquisition.",
    deliverables: ["Meta campaign setup", "Google campaign setup", "Optimisation and reports"],
    icon: "TrendingUp",
    display_order: 6,
    status: "published"
  },
  {
    slug: "website-building",
    name: "Website Building",
    tagline: "Your digital home, built to work for your brand.",
    group_name: "Technology",
    description:
      "We design and build responsive, user-friendly websites for businesses—from landing pages and company websites to e-commerce and custom web experiences.",
    deliverables: ["Landing pages", "Company websites", "E-commerce", "Custom web experiences"],
    icon: "Code2",
    display_order: 7,
    status: "published"
  },
  {
    slug: "ad-films-commercial-production",
    name: "Ad Films & Commercial Cinematic Production",
    tagline: "Big ideas deserve cinematic execution.",
    group_name: "Experiences",
    description:
      "We conceptualise and produce commercial films that combine storytelling, visual direction and professional production to create memorable advertising content for brands.",
    deliverables: ["Commercial films", "Ad films", "Agreed final cuts"],
    icon: "Clapperboard",
    display_order: 8,
    status: "published"
  },
  {
    slug: "creative-strategy-campaign",
    name: "Creative Strategy & Campaign",
    tagline: "One powerful idea. An entire campaign built around it.",
    group_name: "Strategy",
    description:
      "We develop campaign concepts rooted in strategy and audience insight, then turn the core idea into a complete creative direction and, when required, take care of the execution from concept to completion.",
    deliverables: ["Campaign concept", "Creative direction", "Execution plan"],
    icon: "Target",
    display_order: 9,
    status: "published"
  },
  {
    slug: "social-media-content-creation",
    name: "Social Media Content Creation",
    tagline: "Consistent content with a clear creative direction.",
    group_name: "Brand + Creative",
    description:
      "We create platform-ready social content for brands, including Reels, posts, carousels, stories and other content formats—built around your brand, audience and communication goals.",
    deliverables: ["Reels", "Posts", "Carousels", "Stories"],
    icon: "Layers",
    display_order: 10,
    status: "published"
  }
];

const PROJECTS = [
  {
    slug: "narchuvai-foods",
    title: "Narchuvai Foods",
    client: "Narchuvai Foods",
    category: "Brand Strategy, Content & Production",
    industry: "Food & Consumer Products",
    description:
      "Ryzeworks partnered with Narchuvai to strengthen its digital brand presence by blending authentic Chettinad heritage with contemporary storytelling—communicating product authenticity, building consumer trust and driving product demand.",
    hero_image: "/images/projects/narchuvai-foods.jpg",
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
    is_featured: true,
    is_verified: true,
    status: "published"
  },
  {
    slug: "sri-pragyaa",
    title: "Sri Pragyaa",
    client: "Sri Pragyaa CA Institute",
    category: "Storytelling & Content Planning",
    industry: "Education",
    description:
      "Communicating founder philosophy, academy identity and aspirant-focused CA and CMA coaching education through structured storytelling scripts and content planning.",
    hero_image: "/images/projects/sri-pragyaa.jpg",
    tags: ["Storytelling Scripts", "Content Planning", "Education Brand"],
    is_featured: true,
    is_verified: true,
    status: "published"
  },
  {
    slug: "eththisai",
    title: "Eththisai",
    client: "Eththisai",
    category: "Social Content & Event Communication",
    industry: "Community & Events",
    description:
      "Communicating a global Tamil community and event initiatives through cohesive social content and structured event communication planning.",
    hero_image: "/images/projects/eththisai.jpg",
    tags: ["Social Content", "Event Communication", "Community"],
    is_featured: true,
    is_verified: true,
    status: "published"
  },
  {
    slug: "china-india-business-bridge",
    title: "China India Business Bridge (CIBB)",
    client: "China India Business Bridge (CIBB)",
    category: "Reel, Post & Story Planning",
    industry: "Business Community",
    description:
      "Communicating community value and cross-border business-related content through structured Reel, post and story planning.",
    hero_image: "/images/projects/cibb.jpg",
    tags: ["Reel Planning", "Content Strategy", "Business Community"],
    is_featured: true,
    is_verified: true,
    status: "published"
  }
];

const PROJECT_SERVICE_MAPPINGS = [
  {
    project_slug: "narchuvai-foods",
    service_slugs: [
      "branding",
      "creative-strategy-campaign",
      "video-production",
      "creative-design",
      "social-media-handling",
      "performance-marketing",
      "social-media-content-creation"
    ]
  },
  {
    project_slug: "sri-pragyaa",
    service_slugs: ["creative-strategy-campaign", "social-media-content-creation"]
  },
  {
    project_slug: "eththisai",
    service_slugs: ["social-media-content-creation", "creative-strategy-campaign"]
  },
  {
    project_slug: "china-india-business-bridge",
    service_slugs: ["social-media-content-creation", "video-production"]
  }
];

const CASE_STUDIES = [
  {
    slug: "narchuvai-foods-heritage-storytelling",
    project_slug: "narchuvai-foods",
    client: "Narchuvai Foods",
    title: "Narchuvai Foods — Translating heritage into contemporary food storytelling.",
    headline: "Connecting Chettinad Culinary Heritage with Modern Consumers",
    challenge:
      "Communicate authentic Chettinad-inspired heritage, product appeal (ghee, millet laddoos and health mix) and everyday relevance in social-first formats.",
    strategy:
      "Proposed content pillars around heritage, product preparation, ingredient storytelling and everyday consumption paired with short-form video concepts built on a clear narrative.",
    execution: "Discovery -> content planning -> scripting -> shoot -> edit -> publishing.",
    results:
      "Draft narrative for a project in progress — verified campaign performance metrics will be published upon completion.",
    accent_color: "from-amber-950/50 via-purple-950/30 to-slate-950/80",
    hero_image: "/images/case-studies/narchuvai-wide.jpg",
    tag: "Food & Consumer Products · In Progress",
    status: "published"
  }
];

const ARTICLES = [
  {
    slug: "why-a-brand-needs-more-than-consistent-posting",
    title: "Why a brand needs more than consistent posting",
    category: "BRANDING",
    read_time: "1 min read",
    summary:
      "A consistent posting schedule can keep a business visible, but visibility alone does not explain why customers should choose it.",
    cover_image: "/images/insights/branding.jpg",
    content:
      "A consistent posting schedule can keep a business visible, but visibility alone does not explain why customers should choose it.\n\nStart with the audience, the problem the business solves and the promise it can deliver. Translate those decisions into messaging, visual identity and content pillars. Then measure whether the audience understands the offer and takes the intended next step.\n\nConsistency works best when it reinforces a clear position.",
    tags: ["Branding", "Business Growth"],
    seo_title: "Why a Brand Needs More Than Consistent Posting | Ryzeworks",
    seo_description:
      "Discover why visibility alone is not enough and how clear brand positioning turns consistent posting into measurable customer preference.",
    status: "published",
    published_at: "2026-12-01T00:00:00Z"
  },
  {
    slug: "designing-content-around-business-objectives",
    title: "Designing content around business objectives",
    category: "CONTENT STRATEGY",
    read_time: "1 min read",
    summary: "Before producing a reel or graphic, identify what it should achieve.",
    cover_image: "/images/insights/content-strategy.jpg",
    content:
      "Before producing a reel or graphic, identify what it should achieve. Awareness content introduces a problem or idea; consideration content explains value and answers objections; conversion content makes the next step clear.\n\nA balanced content plan connects these stages rather than treating every post as a sales pitch. Review performance against the purpose of each piece and use the findings to improve the next cycle.",
    tags: ["Content Strategy", "Business Growth"],
    seo_title: "Designing Content Around Business Objectives | Ryzeworks",
    seo_description:
      "Learn how to connect awareness, consideration, and conversion content around clear business goals rather than treating every post as a sales pitch.",
    status: "published",
    published_at: "2026-12-01T00:00:00Z"
  },
  {
    slug: "what-makes-a-website-a-useful-business-asset",
    title: "What makes a website a useful business asset?",
    category: "DIGITAL MARKETING",
    read_time: "1 min read",
    summary:
      "A useful website helps visitors understand what a company does, whether it can solve their problem and how to get in touch.",
    cover_image: "/images/insights/digital-marketing.jpg",
    content:
      "A useful website helps visitors understand what a company does, whether it can solve their problem and how to get in touch.\n\nClear service pages, relevant proof, accessible navigation and a simple enquiry process matter more than decorative complexity. Define the desired visitor action before designing the page, then measure whether users can complete it. A website should evolve as the business learns more about its customers.",
    tags: ["Digital Marketing", "Business Growth"],
    seo_title: "What Makes a Website a Useful Business Asset? | Ryzeworks",
    seo_description:
      "Explore how clear service pages, accessible navigation, and focused enquiry flows turn a company website into a practical business asset.",
    status: "published",
    published_at: "2026-12-01T00:00:00Z"
  }
];

const CAREER_ROLES = [
  {
    slug: "business-development-executive",
    title: "Business Development Executive",
    department: "Sales",
    employment_type: "Full-time",
    location: "Chennai",
    badge: null,
    status: "published"
  },
  {
    slug: "video-editor",
    title: "Video Editor",
    department: "Creative",
    employment_type: "Full-time",
    location: "Chennai",
    badge: null,
    status: "published"
  },
  {
    slug: "graphic-designer",
    title: "Graphic Designer",
    department: "Creative",
    employment_type: "Full-time",
    location: "Chennai",
    badge: null,
    status: "published"
  },
  {
    slug: "content-writer",
    title: "Content Writer",
    department: "Marketing / Creative",
    employment_type: "Full-time",
    location: "Chennai",
    badge: null,
    status: "published"
  }
];

async function seed() {
  console.log("=== STARTING RYZEWORKS SRS v0.2 DATABASE SYNC ===");

  // 0. Archive / clean legacy demo placeholder records
  const legacyServiceSlugs = ["strategy", "brand-creative", "technology", "marketing", "experiences"];
  const legacyProjectSlugs = ["nostic", "zepto", "yulu", "cred", "simpl", "razorpay"];
  const legacyCaseStudySlugs = ["nostic-transformation", "razorpay-scale", "simpl-engagement"];
  const legacyArticleSlugs = [
    "future-of-brand-building-in-ai-world",
    "growth-strategies-that-actually-work-in-2024",
    "growth-strategies-that-actually-work-in-2026",
    "how-ai-is-transforming-digital-products",
    "from-idea-to-execution-for-startup-founders"
  ];
  const legacyCareerSlugs = [
    "senior-brand-designer",
    "motion-designer",
    "frontend-engineer",
    "copywriter-strategist",
    "project-manager",
    "creative-intern"
  ];

  await supabase.from("case_studies").delete().in("slug", legacyCaseStudySlugs);
  await supabase.from("projects").delete().in("slug", legacyProjectSlugs);
  await supabase.from("services").delete().in("slug", legacyServiceSlugs);
  await supabase.from("articles").delete().in("slug", legacyArticleSlugs);
  await supabase.from("career_roles").update({ status: "archived" }).in("slug", legacyCareerSlugs);
  // Quarantine unapproved / placeholder testimonials per SRS Section 3.6 & 9 (N/A)
  await supabase.from("testimonials").update({ status: "rejected" }).neq("status", "rejected");

  // 1. Seed Services
  console.log("Seeding 10 services...");
  const { data: seededServices, error: sErr } = await supabase
    .from("services")
    .upsert(SERVICES, { onConflict: "slug" })
    .select("id, slug");

  if (sErr) {
    console.error("Error seeding services:", sErr);
    process.exit(1);
  }
  console.log(`Seeded ${seededServices.length} services.`);

  const serviceMap = {};
  seededServices.forEach((s) => {
    serviceMap[s.slug] = s.id;
  });

  // 2. Seed Projects
  console.log("Seeding 4 projects...");
  const { data: seededProjects, error: pErr } = await supabase
    .from("projects")
    .upsert(PROJECTS, { onConflict: "slug" })
    .select("id, slug");

  if (pErr) {
    console.error("Error seeding projects:", pErr);
    process.exit(1);
  }
  console.log(`Seeded ${seededProjects.length} projects.`);

  const projectMap = {};
  seededProjects.forEach((p) => {
    projectMap[p.slug] = p.id;
  });

  // 3. Seed project_services
  console.log("Seeding project_services relationships...");
  const projectServicesRows = [];
  for (const map of PROJECT_SERVICE_MAPPINGS) {
    const projectId = projectMap[map.project_slug];
    if (projectId) {
      for (const serviceSlug of map.service_slugs) {
        const serviceId = serviceMap[serviceSlug];
        if (serviceId) {
          projectServicesRows.push({
            project_id: projectId,
            service_id: serviceId
          });
        }
      }
    }
  }

  for (const p of seededProjects) {
    await supabase.from("project_services").delete().eq("project_id", p.id);
  }
  const { error: psErr } = await supabase.from("project_services").insert(projectServicesRows);
  if (psErr) {
    console.error("Error seeding project_services:", psErr);
  } else {
    console.log(`Seeded ${projectServicesRows.length} project_services joins.`);
  }

  // 4. Seed Case Studies
  console.log("Seeding case studies...");
  const caseStudiesRows = CASE_STUDIES.map((cs) => ({
    slug: cs.slug,
    project_id: projectMap[cs.project_slug] || null,
    client: cs.client,
    title: cs.title,
    headline: cs.headline,
    challenge: cs.challenge,
    strategy: cs.strategy,
    execution: cs.execution,
    results: cs.results,
    accent_color: cs.accent_color,
    hero_image: cs.hero_image,
    tag: cs.tag,
    status: cs.status
  }));

  const { data: seededCS, error: csErr } = await supabase
    .from("case_studies")
    .upsert(caseStudiesRows, { onConflict: "slug" })
    .select("id, slug");

  if (csErr) {
    console.error("Error seeding case studies:", csErr);
  } else {
    console.log(`Seeded ${seededCS.length} case studies.`);
  }

  // 5. Seed Articles
  console.log("Seeding articles...");
  const { data: seededArticles, error: aErr } = await supabase
    .from("articles")
    .upsert(ARTICLES, { onConflict: "slug" })
    .select("id, slug");

  if (aErr) {
    console.error("Error seeding articles:", aErr);
  } else {
    console.log(`Seeded ${seededArticles.length} articles.`);
  }

  // 6. Seed Career Roles
  console.log("Seeding career roles...");
  const { data: seededCareers, error: cErr } = await supabase
    .from("career_roles")
    .upsert(CAREER_ROLES, { onConflict: "slug" })
    .select("id, slug");

  if (cErr) {
    console.error("Error seeding career roles:", cErr);
  } else {
    console.log(`Seeded ${seededCareers.length} career roles.`);
  }

  // 7. Verify counts
  console.log("\n=== VERIFYING FINAL PUBLISHED ROW COUNTS ===");
  for (const t of ["services", "projects", "case_studies", "articles", "career_roles"]) {
    const { count, error } = await supabase
      .from(t)
      .select("*", { count: "exact", head: true })
      .eq("status", "published");
    if (error) {
      console.error(`Count ${t} error:`, error.message);
    } else {
      console.log(`Table '${t}' (published): ${count} rows`);
    }
  }

  console.log("=== SEEDING COMPLETED SUCCESSFULLY ===");
}

seed().catch((err) => {
  console.error("Fatal seed error:", err);
  process.exit(1);
});
