export const SITE_CONFIG = {
  name: "DXC",
  brandName: "Juffali Digital Excellence",
  fullName: "Juffali Digital Excellence",
  parentCompany: {
    name: "Juffali Group",
    short: "Juffali",
    url: "https://juffali.com",
  },
  tagline: "Building the future of digital excellence.",
  logoTagline: "Juffali Digital Excellence Company",
  description:
    "Juffali Digital Excellence delivers enterprise IT, ERP, cloud, cybersecurity, and digital transformation for organizations across Saudi Arabia and beyond.",
  url: "https://dxc.com.sa",
  email: "info@dxc.com.sa",
  phone: "+966 12 000 0000",
  location: {
    city: "Jeddah",
    country: "Kingdom of Saudi Arabia",
  },
  locale: "en",
  social: {
    linkedin: "https://www.linkedin.com/company/juffali/",
    instagram: "https://www.instagram.com/juffaligroup/",
  },
  brochure: {
    label: "Download brochure",
    href: "/downloads/Juffali-Brochure_EN.pdf",
    fileName: "Juffali-Brochure_EN.pdf",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Careers", href: "/careers" },
  { label: "Vendor", href: "/vendor-registration" },
  { label: "Contact", href: "/contact" },
] as const;

export const NAV_LEFT = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
] as const;

export const NAV_RIGHT = [
  { label: "Careers", href: "/careers" },
  { label: "Vendor", href: "/vendor-registration" },
] as const;

export const HERO = {
  eyebrow: "A Juffali Group Company",
  headline: "Juffali Digital\nExcellence Co.",
  supporting:
    "Enterprise IT, ERP, cloud computing, cybersecurity, systems integration, and digital transformation — delivered with precision.",
  cta: { label: "Explore Our Services", href: "/services" },
} as const;

export const ABOUT = {
  eyebrow: "About Us",
  heading: "Driving Digital Excellence\nAcross Every Enterprise",
  body: "Built on the trusted legacy of the Juffali Group, Juffali Digital Excellence partners with organizations to deliver innovative enterprise technology solutions. By combining strategic expertise with ERP, cloud computing, cybersecurity, systems integration, and digital transformation, we help businesses build secure, scalable, and future-ready digital foundations.",
  cta: { label: "Learn More", href: "/about" },
  paragraphs: [
    "Built on the trusted legacy of the Juffali Group, Juffali Digital Excellence partners with organizations to deliver innovative enterprise technology solutions. By combining strategic expertise with ERP, cloud computing, cybersecurity, systems integration, and digital transformation, we help businesses build secure, scalable, and future-ready digital foundations.",
    "Combining decades of industry heritage with modern engineering expertise, we design, implement, and support enterprise technologies that enable long-term growth, operational excellence, and secure digital transformation.",
    "From strategy and architecture to deployment and ongoing support, we help businesses embrace technology with confidence.",
  ],
} as const;

export const ABOUT_PAGE = {
  hero: {
    eyebrow: "About Us",
    brand: "Juffali Digital Excellence",
    headline: "Building the Future of\nEnterprise Technology.",
    supporting:
      "Juffali Digital Excellence is a member of the Juffali Group, delivering enterprise technology solutions that help organizations modernize, innovate, and grow with confidence. Combining expertise in ERP, cloud computing, cybersecurity, systems integration, and digital transformation, we build secure, scalable, and future-ready technology ecosystems.",
  },
  story: {
    eyebrow: "Our Story",
    heading: "Purpose rooted in\na legacy of trust.",
    lead:
      "As the enterprise technology division of the Juffali Group, we bring decades of institutional strength to the challenges of modern digital transformation.",
    paragraphs: [
      "Organizations today need more than tools — they need a partner who understands how technology, operations, and long-term strategy intersect. We exist to close that gap with clarity, discipline, and enduring expertise.",
      "From ERP and cloud architecture to cybersecurity and systems integration, our work is defined by a single standard: technology that is secure, scalable, and built to serve the enterprise for years to come.",
    ],
  },
  expertise: {
    eyebrow: "Enterprise Expertise",
    heading: "Capabilities shaped\nfor the enterprise.",
    intro:
      "Six disciplines, one coordinated practice — engineered for organizations that operate at scale and expect precision.",
    capabilities: [
      {
        id: "erp",
        index: "01",
        title: "Enterprise Resource Planning",
        description:
          "ERP programs that unify operations, finance, and supply — designed for clarity, control, and measurable performance.",
      },
      {
        id: "cloud",
        index: "02",
        title: "Cloud Solutions",
        description:
          "Secure, scalable cloud architectures that give enterprises flexibility without compromising governance or resilience.",
      },
      {
        id: "cybersecurity",
        index: "03",
        title: "Cybersecurity",
        description:
          "Enterprise-grade protection for critical systems, data, and digital assets — built into every layer of the stack.",
      },
      {
        id: "infrastructure",
        index: "04",
        title: "IT Infrastructure",
        description:
          "High-performance infrastructure foundations that keep modern operations reliable, responsive, and ready to grow.",
      },
      {
        id: "integration",
        index: "05",
        title: "Systems Integration",
        description:
          "Seamless connections across platforms, applications, and data — one coherent digital ecosystem, not a patchwork.",
      },
      {
        id: "consulting",
        index: "06",
        title: "Technology Consulting",
        description:
          "Strategic guidance that aligns technology roadmaps with business objectives and long-term enterprise ambition.",
      },
    ],
  },
  heritage: {
    eyebrow: "Heritage & Legacy",
    heading: "A continuum of\nenterprise excellence.",
    intro:
      "From the founding of the Juffali Group to the rise of Juffali Digital Excellence, our story is one of lasting commitment to progress.",
    milestones: [
      {
        year: "1945",
        title: "Juffali Group founded",
        description:
          "A legacy of enterprise begins — built on integrity, long-term partnerships, and a commitment to national progress.",
      },
      {
        year: "1960s–90s",
        title: "Industrial diversification",
        description:
          "The Group expands across automotive, manufacturing, and industrial ventures, establishing deep operational expertise.",
      },
      {
        year: "2000s",
        title: "Technology acceleration",
        description:
          "Enterprise systems and digital infrastructure become central to how organizations operate, compete, and grow.",
      },
      {
        year: "Today",
        title: "Juffali Digital Excellence",
        description:
          "As the Group's enterprise technology division, we deliver ERP, cloud, cybersecurity, and transformation with heritage-backed trust.",
      },
      {
        year: "Future",
        title: "Future-ready ecosystems",
        description:
          "We continue to help organizations modernize with confidence — building secure, scalable technology for what comes next.",
      },
    ],
  },
  values: {
    eyebrow: "Our Values",
    heading: "Principles that\nguide every engagement.",
    items: [
      {
        title: "Excellence",
        description:
          "We hold ourselves to an uncompromising standard — in architecture, delivery, and the lasting quality of every outcome.",
      },
      {
        title: "Innovation",
        description:
          "We adopt proven advances thoughtfully, ensuring modern capability always serves business clarity and operational strength.",
      },
      {
        title: "Integrity",
        description:
          "Trust is our foundation. We advise with honesty, execute with accountability, and protect the interests of those we serve.",
      },
      {
        title: "Collaboration",
        description:
          "The best results emerge in partnership — aligning closely with client teams, stakeholders, and shared objectives.",
      },
      {
        title: "Customer Success",
        description:
          "Success is measured by the enduring value our clients create — resilient systems, confident teams, and lasting growth.",
      },
    ],
  },
  closing: {
    eyebrow: "Partner With Us",
    statement: "Build the Future with Confidence",
    supporting:
      "Every successful digital transformation begins with the right technology partner. At Juffali Digital Excellence, we combine industry expertise with enterprise-grade solutions to help organizations innovate, grow, and stay ahead in an evolving digital landscape.",
    cta: { label: "Contact Us", href: "/contact" },
  },
} as const;

export const SERVICES = [
  {
    id: "erp",
    index: "01",
    title: "Enterprise Resource Planning",
    description:
      "Designing and implementing ERP solutions that streamline operations and improve business performance.",
  },
  {
    id: "cloud",
    index: "02",
    title: "Cloud Solutions",
    description:
      "Scalable cloud infrastructure built for security, flexibility, and growth.",
  },
  {
    id: "cybersecurity",
    index: "03",
    title: "Cybersecurity",
    description:
      "Protecting critical systems, data, and digital assets with enterprise-grade security solutions.",
  },
  {
    id: "infrastructure",
    index: "04",
    title: "IT Infrastructure",
    description:
      "Building resilient, high-performance infrastructure that supports modern business operations.",
  },
  {
    id: "integration",
    index: "05",
    title: "Systems Integration",
    description:
      "Connecting platforms, applications, and data into one seamless digital ecosystem.",
  },
  {
    id: "consulting",
    index: "06",
    title: "Technology Consulting",
    description:
      "Helping organizations define technology strategies aligned with long-term business objectives.",
  },
] as const;

export const SERVICES_SECTION = {
  eyebrow: "Services",
  heading: "Six disciplines.\nOne standard of excellence.",
  intro:
    "From ERP and cloud to cybersecurity and consulting — a coordinated enterprise practice engineered for organizations that operate at scale.",
} as const;

export const SERVICES_PAGE = {
  hero: {
    eyebrow: "Services",
    brand: "Juffali Digital Excellence",
    headline: "Enterprise Solutions.\nBuilt for the Future.",
    supporting:
      "We help organizations accelerate digital transformation with enterprise technology that is secure, scalable, and engineered for lasting performance — from core systems and cloud architecture to cybersecurity, integration, and strategic advisory.",
  },
  overview: {
    eyebrow: "Our Approach",
    heading: "Technology that solves\ncomplex enterprise challenges.",
    lead:
      "Every engagement begins with the business — its ambitions, constraints, and the systems that must perform under real operational pressure.",
    paragraphs: [
      "We do not deliver technology in isolation. We design coordinated capabilities that unify people, process, and platforms — so transformation creates clarity instead of complexity.",
      "Whether modernizing an ERP landscape, hardening a security posture, or connecting fragmented systems into one coherent ecosystem, our work is defined by precision, accountability, and outcomes that endure.",
    ],
  },
  departments: {
    eyebrow: "Our Departments",
    heading: "Leadership across\nevery practice.",
    intro:
      "Accountable teams with deep enterprise expertise — organized to deliver with precision, continuity, and the institutional standards of the Juffali Group.",
    items: [
      {
        id: "dept-1",
        index: "01",
        name: "General Management",
        manager: "Tareq Abu Assaf",
        role: "General Manager",
        icon: "lattice",
      },
      {
        id: "dept-2",
        index: "02",
        name: "Application & Support",
        manager: "Haitham Yaseen",
        role: "Application & Support Manager",
        icon: "orbit",
      },
      {
        id: "dept-3",
        index: "03",
        name: "Infrastructure & Tech Services",
        manager: "Sheikh Al Saggaf",
        role: "Infrastructure & Tech Services Manager",
        icon: "axis",
      },
      {
        id: "dept-4",
        index: "04",
        name: "Project Management",
        manager: "Abdul Azeez Syed",
        role: "Project Manager",
        icon: "orbit",
      },
    ],
  },
  core: {
    eyebrow: "Core Services",
    heading: "Six disciplines.\nOne standard of excellence.",
    intro:
      "A coordinated enterprise practice — engineered for organizations that operate at scale and expect uncompromising delivery.",
    services: [
      {
        id: "erp",
        index: "01",
        title: "Enterprise Resource Planning",
        description:
          "ERP programs that unify finance, supply, and operations — designed for control, clarity, and measurable performance across the enterprise.",
        detail:
          "From process design to go-live and stabilization, we implement systems that become the operational backbone of the organization.",
        visual: "erp",
      },
      {
        id: "cloud",
        index: "02",
        title: "Cloud Solutions",
        description:
          "Secure, scalable cloud architectures that give enterprises flexibility without compromising governance, resilience, or cost discipline.",
        detail:
          "We design hybrid and cloud-native environments built for continuity, compliance, and confident growth.",
        visual: "cloud",
      },
      {
        id: "cybersecurity",
        index: "03",
        title: "Cybersecurity",
        description:
          "Enterprise-grade protection for critical systems, data, and digital assets — embedded into every layer of the technology stack.",
        detail:
          "We strengthen identity, infrastructure, and application security so risk is managed with precision, not reaction.",
        visual: "security",
      },
      {
        id: "infrastructure",
        index: "04",
        title: "IT Infrastructure",
        description:
          "High-performance infrastructure foundations that keep modern operations reliable, responsive, and ready to scale.",
        detail:
          "Networks, compute, storage, and platforms engineered for availability — and for the demands of tomorrow.",
        visual: "infra",
      },
      {
        id: "integration",
        index: "05",
        title: "Systems Integration",
        description:
          "Seamless connections across platforms, applications, and data — one coherent digital ecosystem, not a patchwork of tools.",
        detail:
          "We eliminate friction between systems so information flows with integrity and processes move as one.",
        visual: "integration",
      },
      {
        id: "consulting",
        index: "06",
        title: "Technology Consulting",
        description:
          "Strategic guidance that aligns technology roadmaps with business objectives and long-term enterprise ambition.",
        detail:
          "We help leadership decide where to invest, what to modernize, and how to sequence change with clarity.",
        visual: "consulting",
      },
    ],
  },
  industries: {
    eyebrow: "Industries We Serve",
    heading: "Deep context.\nEnterprise outcomes.",
    intro:
      "Our work spans industries where reliability, regulation, and scale are non-negotiable — informed by the operational heritage of the Juffali Group.",
    items: [
      {
        index: "01",
        name: "Automotive",
        description:
          "Dealer, distribution, and aftersales technology that keeps complex commercial networks running with precision.",
      },
      {
        index: "02",
        name: "Retail",
        description:
          "Connected commerce platforms and operational systems that unify customer experience with backend excellence.",
      },
      {
        index: "03",
        name: "Manufacturing",
        description:
          "Production, supply, and plant systems engineered for continuity, visibility, and measurable throughput.",
      },
      {
        index: "04",
        name: "Chemical",
        description:
          "Resilient technology for regulated environments — where control, safety, and auditability define every decision.",
      },
      {
        index: "05",
        name: "Enterprise Organizations",
        description:
          "Large-scale institutions that require secure, integrated platforms and partners who understand complexity.",
      },
    ],
  },
  why: {
    eyebrow: "Why Choose Us",
    heading: "A partner built for\nenterprise confidence.",
    items: [
      {
        title: "Backed by the Juffali Group",
        description:
          "Institutional strength, long-term commitment, and a legacy of enterprise trust behind every engagement.",
      },
      {
        title: "Enterprise-grade expertise",
        description:
          "Specialists across ERP, cloud, security, infrastructure, and integration — coordinated as one practice.",
      },
      {
        title: "Secure and scalable solutions",
        description:
          "Architectures designed for resilience, governance, and growth — never short-term convenience.",
      },
      {
        title: "End-to-end implementation",
        description:
          "From strategy and design through deployment and stabilization — one accountable delivery partner.",
      },
      {
        title: "Long-term strategic partnerships",
        description:
          "We stay beyond go-live, aligning technology evolution with the trajectory of the business.",
      },
      {
        title: "Future-ready technology",
        description:
          "Modern capability adopted thoughtfully — so innovation strengthens the enterprise instead of destabilizing it.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Questions enterprises\nask before they begin.",
    items: [
      {
        question: "What types of organizations do you typically partner with?",
        answer:
          "We work with mid-to-large enterprises and institutions that require secure, scalable technology — particularly across automotive, retail, manufacturing, chemical, and complex multi-entity organizations.",
      },
      {
        question: "Do you deliver end-to-end programs or specialized workstreams?",
        answer:
          "Both. We lead full transformation programs and also engage for focused workstreams such as ERP implementation, cloud migration, cybersecurity hardening, or systems integration — always with enterprise accountability.",
      },
      {
        question: "How do you approach risk, security, and compliance?",
        answer:
          "Security and governance are designed into the architecture from the outset. We align delivery with your risk posture, regulatory obligations, and operational continuity requirements.",
      },
      {
        question: "What does engagement typically look like from start to finish?",
        answer:
          "Every engagement follows a disciplined path: discover, strategy, design, implementation, integration, and ongoing support — with clear milestones, ownership, and measurable outcomes at each stage.",
      },
      {
        question: "Can you support existing platforms as well as new implementations?",
        answer:
          "Yes. We modernize and integrate existing landscapes, stabilize underperforming systems, and introduce new platforms where they create lasting operational value.",
      },
      {
        question: "How do we begin a conversation with your team?",
        answer:
          "Start with a brief outline of your objectives and current environment. Our team will respond with next steps and, where appropriate, a structured discovery discussion.",
      },
    ],
  },
  closing: {
    eyebrow: "Begin the Journey",
    statement:
      "Future-Ready Solutions Start Here.",
    supporting:
      "Whether you are modernizing core systems, strengthening security, or defining a multi-year technology roadmap — Juffali Digital Excellence is ready to help your organization move forward with clarity and confidence.",
    cta: { label: "Contact Us", href: "/contact" },
  },
} as const;

export const INDUSTRIES = [
  {
    index: "01",
    name: "Automotive",
    description: "Dealer, distribution, and aftersales technology.",
  },
  {
    index: "02",
    name: "Retail",
    description: "Connected commerce and point-of-sale systems.",
  },
  {
    index: "03",
    name: "Manufacturing",
    description: "Operational systems for production and supply.",
  },
  {
    index: "04",
    name: "Chemical",
    description: "Resilient systems for regulated operations.",
  },
] as const;

export const APPROACH = {
  eyebrow: "Our Approach",
  heading: "A disciplined path from strategy to support.",
  steps: [
    {
      step: "01",
      title: "Discover",
      description: "Understand the business, its goals, and its constraints.",
    },
    {
      step: "02",
      title: "Plan",
      description: "Define architecture, scope, and a clear delivery roadmap.",
    },
    {
      step: "03",
      title: "Build",
      description: "Engineer and integrate systems with production discipline.",
    },
    {
      step: "04",
      title: "Deploy",
      description: "Roll out with minimal disruption to daily operations.",
    },
    {
      step: "05",
      title: "Support",
      description: "Operate, maintain, and improve systems over time.",
    },
  ],
} as const;

export const METRICS = [
  { value: 6, suffix: "", label: "Core service areas" },
  { value: 4, suffix: "", label: "Industries served" },
  { value: 5, suffix: "", label: "Stage delivery method" },
  { value: null, display: "24/7", label: "Managed support" },
] as const;

export const CLOSING = {
  eyebrow: "Partner With Us",
  statement:
    "Partner with Juffali Digital Excellence to modernize your business with secure, scalable, and future-ready enterprise technology solutions.",
  supporting:
    "Whether you are modernizing core systems, strengthening security, or defining your next technology roadmap — our team is ready to help your organization move forward with clarity and confidence.",
  cta: { label: "Contact Us", href: "/contact" },
} as const;

export const CAREERS = {
  eyebrow: "Careers",
  heading: "Build technology that matters.",
  intro:
    "We seek experienced professionals who value precision, accountability, and long-term client relationships. Join a team where enterprise delivery standards and the Juffali legacy define how we work.",
  hero: {
    eyebrow: "Careers",
    headline: "Build Technology\nThat Matters.",
    supporting:
      "We seek experienced professionals who value precision, accountability, and long-term client relationships. Join a team where enterprise delivery standards and the Juffali legacy define how we work.",
  },
  benefits: {
    eyebrow: "Life at DXC",
    headingLead: "We invest in the people who ",
    headingEmphasis: "build what matters.",
    intro:
      "What it means to grow a career with Juffali Digital Excellence — the essentials, in brief.",
    closing: "And that's only where it begins.",
    items: [
      {
        title: "Competitive Compensation",
        description:
          "Attractive salary packages with performance-based rewards.",
      },
      {
        title: "Health & Wellness",
        description:
          "Comprehensive medical coverage and employee wellness support.",
      },
      {
        title: "Professional Growth",
        description:
          "Continuous learning, certifications, and technical training.",
      },
      {
        title: "Career Advancement",
        description:
          "Clear opportunities for internal growth and leadership development.",
      },
      {
        title: "Collaborative Culture",
        description:
          "Work alongside experienced professionals on enterprise technology projects.",
      },
      {
        title: "Work-Life Balance",
        description:
          "Paid annual leave, public holidays, and supportive work policies.",
      },
      {
        title: "Cutting-Edge Technology",
        description:
          "Access to modern tools, platforms, and enterprise solutions.",
      },
      {
        title: "Recognition & Rewards",
        description:
          "We celebrate outstanding performance, dedication, and innovation.",
      },
    ],
  },
  openings: [
    {
      title: "Senior Cloud Architect",
      location: "Jeddah",
      type: "Full-time",
    },
    {
      title: "Cybersecurity Consultant",
      location: "Jeddah / Riyadh",
      type: "Full-time",
    },
    {
      title: "ERP Implementation Specialist",
      location: "Jeddah",
      type: "Full-time",
    },
    {
      title: "Systems Integration Engineer",
      location: "Jeddah",
      type: "Full-time",
    },
  ],
  cvSection: {
    intro:
      "To express interest in a role not listed, submit your CV below.",
    heading: "Submit Your CV",
    fields: {
      name: "Your Name*",
      email: "Your Email*",
      message:
        "Tell us about yourself and why you're interested, list all the previous experiences",
      cv: "Upload Your CV*",
      cvHint: "PDF or Word · max 5MB",
    },
    submit: "Submit CV",
  },
} as const;

export const VENDOR_REGISTRATION = {
  eyebrow: "Supplier Registration",
  heading: "Become an Approved Supplier.",
  intro:
    "We welcome qualified suppliers and service providers who share our commitment to quality, reliability, and innovation. Complete the registration below, and our procurement team will review your submission.",
  hero: {
    eyebrow: "Supplier Registration",
    headline: "Become an Approved\nSupplier.",
    supporting:
      "We welcome qualified suppliers and service providers who share our commitment to quality, reliability, and innovation. Complete the registration below, and our procurement team will review your submission.",
  },

  process: {
    eyebrow: "Registration Process",
    heading: "A clear path to partnership.",
    intro:
      "Four considered steps — from your submission to full vendor approval. Each stage is handled with the diligence our procurement standards require.",
    steps: [
      {
        index: "01",
        title: "Submit Application",
        description:
          "Complete the registration form with your company, contact, and business details.",
      },
      {
        index: "02",
        title: "Procurement Review",
        description:
          "Our procurement team evaluates your submission against current requirements.",
      },
      {
        index: "03",
        title: "Document Verification",
        description:
          "Certifications and supporting documents are validated for compliance.",
      },
      {
        index: "04",
        title: "Vendor Approval",
        description:
          "Approved suppliers are onboarded and added to our qualified vendor registry.",
      },
    ],
  },

  form: {
    eyebrow: "Registration Form",
    heading: "Tell us about your company.",
    intro:
      "Fields marked with an asterisk are required. Your information is handled securely and used solely for supplier evaluation.",
    countries: [
      "Saudi Arabia",
      "United Arab Emirates",
      "Bahrain",
      "Kuwait",
      "Oman",
      "Qatar",
      "Egypt",
      "Jordan",
      "Lebanon",
      "India",
      "Pakistan",
      "United Kingdom",
      "United States",
      "Germany",
      "France",
      "Other",
    ],
    industries: [
      "Information Technology",
      "Software Development",
      "Hardware & Equipment",
      "Telecommunications",
      "Cybersecurity",
      "Cloud & Data Center",
      "Systems Integration",
      "Consulting & Advisory",
      "Manufacturing",
      "Logistics & Supply Chain",
      "Professional Services",
      "Other",
    ],
    companySizes: [
      "1–10 employees",
      "11–50 employees",
      "51–200 employees",
      "201–500 employees",
      "501–1,000 employees",
      "1,000+ employees",
    ],
    areasOfInterest: [
      "ERP Solutions",
      "Cloud Solutions",
      "Cybersecurity",
      "IT Infrastructure",
      "Systems Integration",
      "Technology Consulting",
      "Hardware Supply",
      "Software Development",
      "Managed Services",
      "Other",
    ],
    certifications: [
      "Commercial Registration",
      "VAT Certificate",
      "ISO 9001",
      "ISO 27001",
      "Saudi Business License",
      "Other Certifications",
    ],
    uploads: [
      {
        id: "companyProfile",
        label: "Company Profile",
        maxMB: 10,
        multiple: false,
      },
      {
        id: "commercialRegistration",
        label: "Commercial Registration",
        maxMB: 5,
        multiple: false,
      },
      {
        id: "vatCertificate",
        label: "VAT Certificate",
        maxMB: 5,
        multiple: false,
      },
      {
        id: "isoCertifications",
        label: "ISO & Other Certifications",
        maxMB: 5,
        multiple: true,
      },
      {
        id: "additionalDocuments",
        label: "Additional Supporting Documents",
        maxMB: 10,
        multiple: true,
      },
    ],
    additionalInfoPlaceholder:
      "Tell us about your company, your capabilities, and any additional information that may support your application.",
    declarations: [
      "I certify that the information provided is accurate and complete.",
      "I consent to Juffali Digital Excellence reviewing and securely storing this information for supplier evaluation purposes.",
    ],
    submitLabel: "Submit Registration",
  },

  success: {
    headline: "Registration Submitted Successfully",
    body: "Thank you for your interest in partnering with Juffali Digital Excellence. Our procurement team will review your application and contact you if additional information or documentation is required.",
  },
} as const;

export const CONTACT = {
  heading: "Contact Us",
  hero: {
    eyebrow: "Contact",
    headline: "Let's Build\nSomething Lasting.",
    supporting:
      "For further information on our businesses or to enquire about partnerships, reach our team directly or complete the form below.",
  },
  office: {
    label: "Corporate Office",
    addressLines: ["P.O. Box 1049, Jeddah 21431", "Kingdom of Saudi Arabia."],
    tel: "+966 12 667 2222",
    fax: "+966 12 669 4010",
    email: "juffali@eajb.com.sa",
  },
  brochure: {
    label: "Download brochure",
    href: "/downloads/Juffali-Brochure_EN.pdf",
    fileName: "Juffali-Brochure_EN.pdf",
  },
  formIntro:
    "For further information on our businesses or to enquire about partnerships with us please complete the below form:",
  map: {
    eyebrow: "Find Us",
    heading: "Juffali HQ, Jeddah",
    description:
      "Visit our corporate headquarters in Jeddah — connecting enterprise clients across the Kingdom and the wider region.",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3712.487!2d39.1752984!3d21.5459566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3d021fe105479%3A0x7666649587fa84b4!2sJuffali%20HQ!5e0!3m2!1sen!2ssa!4v1720000000000!5m2!1sen!2ssa",
    externalUrl: "https://maps.app.goo.gl/xgzQ6EJVEeHzHyRr9",
  },
} as const;

export const BRAND = {
  colors: {
    primary: "#0032c8",
    link: "#2271b1",
    canvas: "#f7f4ef",
    ink: "#333333",
  },
  motion: {
    defaultDuration: 0.9,
    stagger: 0.08,
  },
} as const;
