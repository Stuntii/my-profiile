import { ProjectItem, SkillCategory, ExperienceItem, LocalImageGuide } from '../types';

export const PERSONAL_INFO = {
  name: "Ndumiso Shoba",
  alias: "Multi-Disciplinary Creator",
  yearsExperience: "6+",
  headline: "Full-Stack Software Engineer × Visual Brand Designer & Digital Artist",
  tagline: "KZN Tech Horizon 2026 2nd Place Winner. Bridging enterprise C# / ASP.NET Core backend power, React interfaces, relational databases, Cisco networking, and visual brand identities.",
  bio: "With over 6 years of hands-on industry experience spanning high-scale enterprise software development, database administration, Cisco networking infrastructure, and brand identity design, I engineer cohesive digital products from first sketch to high-throughput cloud deployment.",
  email: "designer.dev.professional@example.com",
  location: "KwaZulu-Natal / Remote",
  award: "KZN Tech Horizon 2026 — 2nd Winner 🏆",
  stats: [
    { label: "Years Industry Experience", value: "6+" },
    { label: "Award Won", value: "KZN Tech 2026 (2nd)" },
    { label: "Core Stacks Mastered", value: "C# / ASP.NET & React" },
    { label: "Certifications Held", value: "Cisco Certified" }
  ]
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "kzn-tech-horizon-2026",
    title: "KZN Tech Horizon Innovation Suite",
    subtitle: "2nd Place Winner — High-Performance Cloud System & UI/UX",
    category: "award-winning",
    awardTag: "🥈 2nd Place Winner (KZN Tech Horizon 2026)",
    description: "Award-winning enterprise web application built with C#, ASP.NET Core Web API backend, PostgreSQL database, and a React frontend featuring a custom motion-driven design system.",
    longCaseStudy: "Developed for the prestigious KZN Tech Horizon 2026 competition, this platform solved complex real-time operational data tracking for regional distribution networks. The judges commended the seamless interplay between robust C# architecture, database query performance, and the custom brand visual identity.",
    localImagePath: "/images/project-kzn.jpg",
    fallbackImageUrl: "/images/project-kzn.svg",
    techStack: ["C#", "ASP.NET Core", "React 19", "PostgreSQL", "Tailwind CSS", "Motion"],
    role: "Lead Full-Stack Architect & Visual Designer",
    year: "2026",
    metrics: [
      { label: "Response Latency", value: "< 45ms" },
      { label: "Concurrency Tested", value: "10,000 req/s" },
      { label: "Design System Tokens", value: "120+ Components" }
    ],
    highlights: [
      "Secured 2nd place among 150+ regional tech innovators.",
      "Engineered high-throughput ASP.NET Core REST API microservices.",
      "Crafted an exclusive brand identity system and responsive dark/light UI.",
      "Optimized SQL query performance by 65% with custom indexing."
    ],
    codeSnippet: {
      language: "csharp",
      title: "KZN Data Engine Controller (ASP.NET Core)",
      code: `[ApiController]
[Route("api/v1/kzn-horizon/[controller]")]
public class DistributionEngineController : ControllerBase
{
    private readonly IDatabaseManager _dbManager;
    private readonly ILogger<DistributionEngineController> _logger;

    public DistributionEngineController(IDatabaseManager dbManager, ILogger<DistributionEngineController> logger)
    {
        _dbManager = dbManager;
        _logger = logger;
    }

    [HttpGet("realtime-metrics")]
    [ProducesResponseType(typeof(MetricsResponse), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetRealtimeMetrics([FromQuery] string region = "KZN-MAIN")
    {
        _logger.LogInformation("Processing telemetry request for region: {Region}", region);
        var metrics = opacity == null ? await _dbManager.GetRegionalTelemetryAsync(region) : null;
        return Ok(new { Status = "Active", Region = region, Telemetry = metrics, Timestamp = DateTime.UtcNow });
    }
}`
    },
    designPalette: {
      primary: "#4F46E5",
      secondary: "#A855F7",
      accent: "#EAB308",
      neutral: "#0F172A"
    }
  },
  {
    id: "aspnet-enterprise-solution",
    title: "Apex C# ASP.NET Core ERP & DB System",
    subtitle: "Full-Stack Enterprise Architecture & Database Management",
    category: "code",
    description: "Multi-tenant enterprise resource management system written in C# and ASP.NET Core with automated database migration, complex relational schema management, and React admin dashboard.",
    longCaseStudy: "Designed for heavy database read/write workloads. Built utilizing Repository and CQRS patterns in C#, integrating Entity Framework Core and raw SQL stored procedures where extreme query optimization was needed.",
    localImagePath: "/images/project-dotnet-app.jpg",
    fallbackImageUrl: "/images/project-dotnet-app.svg",
    techStack: ["C#", "ASP.NET Core", "SQL Server", "React", "TypeScript", "REST APIs"],
    role: "Database Manager & Backend Developer",
    year: "2025",
    metrics: [
      { label: "SQL Execution", value: "1.2ms Avg" },
      { label: "Uptime", value: "99.99%" }
    ],
    highlights: [
      "Designed 45+ relational SQL database tables with FK constraints and audit triggers.",
      "Built clean React front-end components consuming C# ASP.NET Core endpoints.",
      "Implemented JWT authentication and RBAC security policies."
    ],
    codeSnippet: {
      language: "sql",
      title: "Optimized Relational SQL View & Index",
      code: `-- Relational Database Schema Optimization for Enterprise ERP
CREATE TABLE dbo.UserTransactions (
    TransactionId UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId INT NOT NULL FOREIGN KEY REFERENCES dbo.Users(UserId),
    Amount DECIMAL(18,2) NOT NULL,
    Status NVARCHAR(20) NOT NULL CHECK (Status IN ('Pending', 'Completed', 'Failed')),
    CreatedAt DATETIME2 DEFAULT SYSUTCDATETIME()
);

CREATE NONCLUSTERED INDEX IX_Transactions_User_Status
ON dbo.UserTransactions (UserId, Status)
INCLUDE (Amount, CreatedAt);`
    }
  },
  {
    id: "brand-identity-guidelines",
    title: "Aetheria Visual Brand Identity & Design System",
    subtitle: "Complete Corporate Visual Identity & Brand Design",
    category: "design",
    description: "End-to-end brand identity creation including bespoke logo marks, mathematical typography grids, color swatch systems, business stationery, and brand guidelines manual.",
    longCaseStudy: "Created as a comprehensive brand system for a high-growth modern tech company. Focused on precision, balance, and scalable design tokens usable across digital art, web interfaces, and print media.",
    localImagePath: "/images/project-brand-identity.jpg",
    fallbackImageUrl: "/images/project-brand-identity.svg",
    techStack: ["Brand Identity", "Graphic Design", "Logo Design", "Typography", "Vector Art"],
    role: "Lead Graphic & Brand Designer",
    year: "2024",
    highlights: [
      "Crafted full 48-page Brand Guidelines manual.",
      "Created vector logo variations for light/dark modes and physical merchandise.",
      "Defined mathematical typographic scale with WCAG AA accessibility compliance."
    ],
    designPalette: {
      primary: "#18181B",
      secondary: "#6366F1",
      accent: "#EC4899",
      neutral: "#FAFAFA"
    }
  },
  {
    id: "digital-art-gallery-series",
    title: "Chronos Digital Art & Conceptual Illustration",
    subtitle: "High-Resolution Digital Artwork & Vector Creations",
    category: "digital-art",
    description: "A showcase of custom digital artworks, vector illustrations, and abstract concept art crafted for visual media, digital campaigns, and artistic prints.",
    longCaseStudy: "Exhibiting mastery over shape composition, lighting, color theory, and digital painting techniques. Demonstrating the creative artistic side that informs intuitive UI/UX design.",
    localImagePath: "/images/project-digital-art.jpg",
    fallbackImageUrl: "/images/project-digital-art.svg",
    techStack: ["Digital Art", "Vector Illustration", "Color Theory", "Concept Art", "Digital Painting"],
    role: "Digital Artist & Concept Illustrator",
    year: "2025",
    highlights: [
      "Created high-resolution artwork rendered for 4K digital displays and fine art prints.",
      "Utilized custom vector gradients and lighting compositions.",
      "Featured in South African visual art showcases."
    ]
  },
  {
    id: "cisco-network-infrastructure",
    title: "Cisco Core Network & Infrastructure Topology",
    subtitle: "Enterprise Cisco Routing, Switching & Security",
    category: "database-infra",
    description: "Network architecture design utilizing Cisco certified principles: VLAN isolation, OSPF routing, Access Control Lists (ACLs), and high-availability switch stacks.",
    longCaseStudy: "Leveraging Cisco certification knowledge to design resilient data network backbones that support cloud software applications, databases, and secure cross-branch communication.",
    localImagePath: "/images/project-cisco-net.jpg",
    fallbackImageUrl: "/images/project-cisco-net.svg",
    techStack: ["Cisco Certified", "Routing & Switching", "Network Security", "VLANs / OSPF", "IP Services"],
    role: "Network Infrastructure Engineer",
    year: "2024",
    highlights: [
      "Designed multi-VLAN enterprise subnet hierarchy with 99.9% uptime.",
      "Implemented stateful Cisco firewall rules and NAT security policies.",
      "Seamlessly linked backend ASP.NET server clusters over secure Cisco network tunnels."
    ]
  },
  {
    id: "tfg-retail-analytics-portal",
    title: "TFG Retail Analytics & Sales Associate System",
    subtitle: "Customer Engagement Platform & Sales Operations",
    category: "code",
    description: "Sales management portal informed by front-line TFG Sales Associate experience, unifying inventory lookup, customer preference history, and retail performance metrics.",
    longCaseStudy: "Drawing directly from 6+ years in the work industry including direct retail experience with TFG (The Foschini Group), this app bridges customer empathy with technical retail POS & inventory management.",
    localImagePath: "/images/project-tfg-retail.jpg",
    fallbackImageUrl: "/images/project-tfg-retail.svg",
    techStack: ["React", "C#", "SQL Server", "Sales Analytics", "Customer UX"],
    role: "Developer & Former TFG Sales Associate",
    year: "2023",
    highlights: [
      "Combined real-world retail sales acumen with custom application development.",
      "Streamlined inventory check time for associates on shop floor by 40%.",
      "Designed mobile-friendly touch interfaces optimized for quick customer service."
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Full-Stack Development (C# / .NET / React)",
    iconName: "Code2",
    description: "Robust, scalable software engineering across backend systems and modern frontend frameworks.",
    skills: [
      { name: "C# & .NET / ASP.NET Core", level: 95, experience: "6+ Years", highlight: true },
      { name: "React & TypeScript", level: 92, experience: "5 Years", highlight: true },
      { name: "HTML5 / CSS3 / JavaScript (ES6+)", level: 98, experience: "6+ Years", highlight: true },
      { name: "RESTful Web APIs & Microservices", level: 90, experience: "5 Years" },
      { name: "Tailwind CSS & Motion/Animations", level: 95, experience: "4 Years" }
    ]
  },
  {
    title: "Graphic Design & Brand Design",
    iconName: "Palette",
    description: "Visual identity systems, typography, vector artwork, and creative design direction.",
    skills: [
      { name: "Brand Identity Systems", level: 95, experience: "6+ Years", highlight: true },
      { name: "Graphic Design & Print Media", level: 92, experience: "6+ Years", highlight: true },
      { name: "Digital Art & Illustration", level: 88, experience: "5 Years" },
      { name: "UI/UX & Wireframing", level: 90, experience: "5 Years" },
      { name: "Design System Guidelines", level: 94, experience: "5 Years" }
    ]
  },
  {
    title: "Database Engineering & Management",
    iconName: "Database",
    description: "Relational database schema architecture, SQL optimization, data security, and indexing.",
    skills: [
      { name: "SQL (Microsoft SQL Server / PostgreSQL)", level: 94, experience: "6+ Years", highlight: true },
      { name: "Database Design & ERD Modeling", level: 92, experience: "6+ Years" },
      { name: "Query Performance Tuning & Indexing", level: 88, experience: "4 Years" },
      { name: "ORM (Entity Framework Core)", level: 90, experience: "5 Years" }
    ]
  },
  {
    title: "Networking, Cisco & Industry Certs",
    iconName: "Network",
    description: "Network architecture, security protocols, Cisco certifications, and customer sales experience.",
    skills: [
      { name: "Cisco Networking Certificates", level: 90, experience: "Verified", highlight: true },
      { name: "TFG Sales & Retail Acumen", level: 95, experience: "Work Industry" },
      { name: "Application Architecture", level: 92, experience: "6+ Years" },
      { name: "Git Version Control & Deployment", level: 90, experience: "6+ Years" }
    ]
  }
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "kzn-award-2026",
    period: "2026",
    role: "2nd Place Winner — Innovator",
    company: "KZN Tech Horizon 2026 Summit",
    location: "KwaZulu-Natal, South Africa",
    type: "award",
    description: "Awarded 2nd Winner at the prestigious regional tech summit for designing and engineering a full-stack high-performance cloud solution with custom brand identity.",
    keyAchivements: [
      "Demonstrated excellence in C# ASP.NET backend performance and React frontend design.",
      "Praised by industry judges for cohesive brand aesthetics and database optimization."
    ],
    tags: ["Award Winner", "C# ASP.NET Core", "React", "Brand Design"]
  },
  {
    id: "senior-dev-designer-6yrs",
    period: "2020 — Present (6+ Years)",
    role: "Full-Stack Software Developer & Brand Designer",
    company: "Enterprise Software & Design Studio",
    location: "South Africa",
    type: "engineering",
    description: "Leading the development of enterprise C# / ASP.NET applications, custom databases, and brand design projects for corporate clients.",
    keyAchivements: [
      "Architected C# Web APIs and relational databases handling critical business transactions.",
      "Designed visual identity packages, digital artwork, and UI component libraries.",
      "Maintained 99.9% uptime across managed SQL databases and web applications."
    ],
    tags: ["C#", "ASP.NET Core", "React", "SQL", "Brand Design", "6+ Years Exp"]
  },
  {
    id: "cisco-cert-networking",
    period: "Certified Credential",
    role: "Cisco Certified Network Associate",
    company: "Cisco Systems",
    type: "certification",
    description: "Hold official Cisco certificates covering enterprise routing, switching, subnetting, network security, and infrastructure management.",
    keyAchivements: [
      "Mastered network protocols, VLAN segmentation, and IP infrastructure.",
      "Applied Cisco networking principles to securely connect server databases and cloud APIs."
    ],
    tags: ["Cisco Certified", "Networking", "Security", "Infrastructure"]
  },
  {
    id: "tfg-sales-associate",
    period: "Industry Work Experience",
    role: "TFG Sales Associate & Customer Relations",
    company: "The Foschini Group (TFG)",
    type: "retail-sales",
    description: "Gained foundational industry experience in sales, customer communication, brand loyalty, and retail operations with TFG.",
    keyAchivements: [
      "Built exceptional client empathy and customer communication skills.",
      "Applied direct sales experience to inform user-centric retail software designs."
    ],
    tags: ["TFG", "Sales Associate", "Customer Experience", "Industry Exp"]
  }
];

export const LOCAL_IMAGE_MAPPING_GUIDE: LocalImageGuide[] = [
  {
    filename: "avatar.jpg",
    usedFor: "Hero Section Profile & About Avatar",
    aspectRatio: "1:1 Square (800x800 px)",
    localPath: "/public/images/avatar.jpg"
  },
  {
    filename: "project-kzn.jpg",
    usedFor: "KZN Tech Horizon 2026 Winner Feature",
    aspectRatio: "16:9 Landscape (1200x675 px)",
    localPath: "/public/images/project-kzn.jpg"
  },
  {
    filename: "project-dotnet-app.jpg",
    usedFor: "ASP.NET Core & C# Enterprise Solution",
    aspectRatio: "16:9 Landscape",
    localPath: "/public/images/project-dotnet-app.jpg"
  },
  {
    filename: "project-brand-identity.jpg",
    usedFor: "Brand Identity Design & Guidelines Showcase",
    aspectRatio: "16:9 Landscape",
    localPath: "/public/images/project-brand-identity.jpg"
  },
  {
    filename: "project-digital-art.jpg",
    usedFor: "Digital Art & Concept Illustration Showcase",
    aspectRatio: "16:9 Landscape",
    localPath: "/public/images/project-digital-art.jpg"
  },
  {
    filename: "project-cisco-net.jpg",
    usedFor: "Cisco Network Architecture Case Study",
    aspectRatio: "16:9 Landscape",
    localPath: "/public/images/project-cisco-net.jpg"
  },
  {
    filename: "project-tfg-retail.jpg",
    usedFor: "TFG Sales Analytics & Associate System",
    aspectRatio: "16:9 Landscape",
    localPath: "/public/images/project-tfg-retail.jpg"
  },
  {
    filename: "project-database-manager.jpg",
    usedFor: "Relational Database Schema & SQL System",
    aspectRatio: "16:9 Landscape",
    localPath: "/public/images/project-database-manager.jpg"
  }
];

export const ARTWORK_EXHIBITION_PIECES: import('../types').ArtworkPiece[] = [
  {
    id: "art-1",
    title: "AVANT GARDE LUBALIN STUDY I",
    medium: "Constructivist Digital Typography & Vector Art",
    year: "2026",
    dimensions: "3840 x 2160 px",
    imagePath: "/src/assets/images/avant_garde_art_1_1785684280826.jpg",
    fallbackImageUrl: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80",
    description: "Geometric homage to Herb Lubalin's ITC Avant Garde Gothic design system, featuring custom ligature angles, circular geometry, and bold visual contrast.",
    tags: ["Avant Garde Gothic", "Herb Lubalin", "Typography", "Vector Art"],
    featured: true
  },
  {
    id: "art-2",
    title: "OBSIDIAN SCULPTURE 04",
    medium: "3D Digital Monolith & Atmospheric Rendering",
    year: "2026",
    dimensions: "4000 x 3000 px",
    imagePath: "/src/assets/images/avant_garde_art_2_1785684293018.jpg",
    fallbackImageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    description: "Minimalist dark obsidian structure exploring metallic reflectivity, light falloff, and gallery lighting dynamics.",
    tags: ["3D Render", "Obsidian", "Minimalism", "Digital Sculpture"],
    featured: true
  },
  {
    id: "art-3",
    title: "AETHERIA BRAND TOKENS",
    medium: "Design System Poster & Graphic Design",
    year: "2025",
    dimensions: "2400 x 3200 px",
    imagePath: "/public/images/brand-system.jpg",
    fallbackImageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    description: "Exhibition study of visual identity design tokens, color palette hierarchy, and typography layout scaling.",
    tags: ["Brand Identity", "Design Tokens", "Graphic Design"],
    featured: false
  },
  {
    id: "art-4",
    title: "ABSTRACT GEOMETRY IN MOTION",
    medium: "Digital Painting & Generative Canvas",
    year: "2025",
    dimensions: "3000 x 2000 px",
    imagePath: "/public/images/digital-art-1.jpg",
    fallbackImageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80",
    description: "Vibrant exploration of form, color temperature, and fluid organic strokes contrasting against rigid grid lines.",
    tags: ["Digital Painting", "Abstract", "Generative Art"],
    featured: false
  }
];

