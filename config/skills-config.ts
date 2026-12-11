import { SkillCategory, SkillCategoryDef, SkillItem, MarqueeItem } from "@/types";

export const SKILL_CATEGORIES: SkillCategoryDef[] = [
  {
    id: "all",
    label: "ALL TOOLS",
    description: "All tools and platforms",
  },
  {
    id: "ai",
    label: "AI",
    description: "Coding agents and AI-assisted development",
  },
  {
    id: "dev-cloud",
    label: "DEVELOPMENT & CLOUD",
    description: "Cloud services, databases, and version control",
  },
  {
    id: "os",
    label: "OPERATING SYSTEMS",
    description: "Linux and Windows",
  },
  {
    id: "design",
    label: "UI/UX & DESIGN",
    description: "Interface design, graphics, and prototypes",
  },
  {
    id: "shell",
    label: "SHELL & CLI",
    description: "Shell commands and scripting",
  },
  {
    id: "networking",
    label: "NETWORKING TOOLS",
    description: "Packet analysis, network discovery, and simulation",
  },
];

export const SKILLS_DATA: SkillItem[] = [
  {
    name: "Codex",
    category: "ai",
    icon: "codex",
    description:
      "I use Codex to plan changes, review diffs, and run build and browser checks. I match the model and reasoning effort to the task to manage time and token use.",
    proficiency: "Intermediate",
    tags: ["Model Selection", "Code Review"],
    tierDefinition: "Can guide a change from planning through verification.",
  },
  {
    name: "Antigravity",
    category: "ai",
    icon: "antigravity",
    description:
      "I use Antigravity alongside Codex in the same repositories. I keep Markdown handoffs so either agent can pick up the work with the right context.",
    proficiency: "Intermediate",
    tags: ["Agent Workflows", "Context Handoffs"],
    tierDefinition: "Can carry project context across coding agents.",
  },
  // ==========================================
  // Development & Cloud (dev-cloud)
  // ==========================================
  {
    name: "AWS",
    category: "dev-cloud",
    icon: "aws",
    description:
      "I used Lambda and EventBridge to schedule CourtEdge's prediction and grading jobs. Bedrock generates the analysis, DynamoDB stores results, and IAM limits service access.",
    proficiency: "Advanced",
    tags: ["Serverless", "EventDriven", "GenAI"],
    tierDefinition:
      "Can deploy and secure serverless applications on AWS.",
  },
  {
    name: "Google Cloud",
    category: "dev-cloud",
    icon: "gcp",
    description:
      "I used Google Maps APIs for routing, geocoding, and place search in my capstone. I managed API credentials and quotas in Google Cloud.",
    proficiency: "Intermediate",
    tags: ["GoogleMapsAPI", "APIIntegration", "CloudConsole"],
    tierDefinition:
      "Can enable Google Cloud APIs and configure credential restrictions.",
  },
  {
    name: "GitHub",
    category: "dev-cloud",
    icon: "github",
    description:
      "I use branches, pull requests, and merges to manage changes across projects.",
    proficiency: "Intermediate",
    tags: ["VersionControl", "GitFlow", "SourceCodeManagement"],
    tierDefinition:
      "Can manage repositories and integrate changes across branches.",
  },
  {
    name: "Vercel",
    category: "dev-cloud",
    icon: "vercel",
    description:
      "I've connected Git repositories to Vercel and practiced deploying frontend projects.",
    proficiency: "Basic",
    tags: ["Deployment", "EdgeComputing", "FrontendHosting"],
    tierDefinition:
      "Can set up a basic deployment from Git.",
  },
  {
    name: "Supabase",
    category: "dev-cloud",
    icon: "supabase",
    description:
      "I've worked through PostgreSQL setup in Supabase and explored authentication and row-level security.",
    proficiency: "Basic",
    tags: ["PostgreSQL", "BaaS", "Backend"],
    tierDefinition:
      "Familiar with the Supabase dashboard and basic database setup.",
  },
  {
    name: "Firebase",
    category: "dev-cloud",
    icon: "firebase",
    description:
      "I used Firebase Authentication, Firestore, Cloud Storage, and Hosting for a full-stack application.",
    proficiency: "Advanced",
    tags: ["NoSQL", "BaaS", "Authentication"],
    tierDefinition:
      "Can configure Firebase services for a full-stack application.",
  },
  {
    name: "Discord",
    category: "dev-cloud",
    icon: "discord",
    description:
      "I set up Discord servers, configure role permissions, and use bots and webhooks for project notifications.",
    proficiency: "Proficient",
    tags: ["Webhooks", "BotAutomation", "RolePermissions"],
    tierDefinition:
      "Can set up a server with roles, bots, and webhooks.",
  },
  {
    name: "Docker",
    category: "dev-cloud",
    icon: "docker",
    description:
      "I ran local services in Docker for the HR system I worked on during my internship.",
    proficiency: "Intermediate",
    tags: ["Containerization", "DockerCLI", "LocalDevEnvironment"],
    tierDefinition:
      "Can run images and manage containers for local development.",
  },

  // ==========================================
  // Operating Systems (os)
  // ==========================================
  {
    name: "Linux",
    category: "os",
    icon: "linux",
    description:
      "I use Linux for development and day-to-day work, including package installation and environment setup.",
    proficiency: "Proficient",
    tags: ["MultiDistro", "CLI", "PowerUser"],
    tierDefinition:
      "Can work in Linux across multiple distributions.",
  },
  {
    name: "Windows",
    category: "os",
    icon: "windows",
    description:
      "I use Windows for daily work, development, system configuration, and troubleshooting.",
    proficiency: "Advanced",
    tags: ["DesktopOS", "PowerUser", "SystemConfiguration"],
    tierDefinition:
      "Can configure Windows and troubleshoot system and software issues.",
  },

  // ==========================================
  // UI/UX & Design (design)
  // ==========================================
  {
    name: "Figma",
    category: "design",
    icon: "figma",
    description:
      "I use Figma to design interfaces and build interactive prototypes for projects.",
    proficiency: "Proficient",
    tags: ["UIUX", "Prototyping", "Wireframing"],
    tierDefinition:
      "Can design and prototype multi-screen applications.",
  },
  {
    name: "Adobe Photoshop",
    category: "design",
    icon: "photoshop",
    description:
      "I use Photoshop for logos, posters, branding, and interface mockups.",
    proficiency: "Advanced",
    tags: ["GraphicDesign", "Branding", "VisualDesign"],
    tierDefinition:
      "Can produce graphics for projects independently.",
  },
  {
    name: "Adobe Illustrator",
    category: "design",
    icon: "illustrator",
    description:
      "I create scalable graphics and icons in Illustrator for branding and interfaces.",
    proficiency: "Advanced",
    tags: ["VectorDesign", "AssetCreation", "GraphicDesign"],
    tierDefinition:
      "Can take a vector asset from concept through export.",
  },

  // ==========================================
  // Shell & CLI (shell)
  // ==========================================
  {
    name: "PowerShell",
    category: "shell",
    icon: "powershell",
    description:
      "I use PowerShell to troubleshoot Windows and adapt scripts for local setup.",
    proficiency: "Intermediate",
    tags: ["CLI", "Scripting", "SystemManagement"],
    tierDefinition:
      "Can run commands and modify existing scripts.",
  },
  {
    name: "Bash",
    category: "shell",
    icon: "bash",
    description:
      "I use Bash to manage files and run common tasks on Linux systems without a graphical interface.",
    proficiency: "Intermediate",
    tags: ["CLI", "Linux", "Shell"],
    tierDefinition:
      "Can navigate the file system and run routine commands in a terminal.",
  },

  // ==========================================
  // Networking Tools (networking)
  // ==========================================
  {
    name: "Wireshark",
    category: "networking",
    icon: "wireshark",
    description:
      "I used Wireshark in networking labs to capture traffic, apply display filters, and inspect common protocols.",
    proficiency: "Intermediate",
    tags: ["PacketAnalysis", "ProtocolInspection", "Networking"],
    tierDefinition:
      "Can set up captures and interpret basic packet data.",
  },
  {
    name: "Nmap",
    category: "networking",
    icon: "nmap",
    description:
      "I practiced using Nmap in networking labs to identify hosts, open ports, and services.",
    proficiency: "Basic",
    tags: ["NetworkScanning", "PortScanning", "Reconnaissance"],
    tierDefinition:
      "Familiar with basic network discovery commands.",
  },
  {
    name: "Cisco Packet Tracer",
    category: "networking",
    icon: "cisco",
    description:
      "I build Cisco Packet Tracer labs to practice configuring and troubleshooting routing and switching.",
    proficiency: "Advanced",
    tags: ["NetworkSimulation", "TopologyDesign", "LabCreation"],
    tierDefinition:
      "Can build and troubleshoot lab topologies from scratch.",
  },
];

export interface GetSkillsMarqueeItemsOptions {
  includeTechnologies?: boolean;
  includeConcepts?: boolean;
  category?: SkillCategory;
  deduplicateConcepts?: boolean;
}

/**
 * Dynamically generates marquee items comprising technologies and concepts from SKILLS_DATA.
 */
export function getSkillsMarqueeItems(
  options: GetSkillsMarqueeItemsOptions = {}
): MarqueeItem[] {
  const {
    includeTechnologies = true,
    includeConcepts = true,
    category,
    deduplicateConcepts = false,
  } = options;

  const targetSkills =
    category && category !== "all"
      ? SKILLS_DATA.filter((s) => s.category === category)
      : SKILLS_DATA;

  const items: MarqueeItem[] = [];
  const seenConcepts = new Set<string>();

  targetSkills.forEach((skill) => {
    // 1. Add technology
    if (includeTechnologies) {
      items.push({
        id: `tech-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
        label: skill.name,
        name: skill.name,
        type: "technology",
        icon: skill.icon,
        category: skill.category,
      });
    }

    // 2. Add concepts from tags
    if (includeConcepts && skill.tags && skill.tags.length > 0) {
      skill.tags.forEach((tag) => {
        if (deduplicateConcepts) {
          const normalized = tag.toLowerCase();
          if (seenConcepts.has(normalized)) return;
          seenConcepts.add(normalized);
        }

        items.push({
          id: `concept-${skill.name}-${tag}`.toLowerCase().replace(/[^a-z0-9]/g, "-"),
          label: tag,
          name: tag,
          type: "concept",
          category: skill.category,
        });
      });
    }
  });

  return items;
}

/**
 * Dynamically extracts all technologies with metadata from SKILLS_DATA.
 */
export function getSkillsTechnologies(): {
  name: string;
  icon: string;
  category: SkillCategory;
}[] {
  return SKILLS_DATA.map((skill) => ({
    name: skill.name,
    icon: skill.icon,
    category: skill.category,
  }));
}

/**
 * Dynamically extracts all unique concepts (tags) across all skills in SKILLS_DATA.
 */
export function getSkillsConcepts(): string[] {
  const conceptsSet = new Set<string>();
  SKILLS_DATA.forEach((skill) => {
    skill.tags?.forEach((tag) => conceptsSet.add(tag));
  });
  return Array.from(conceptsSet);
}

/**
 * Default precomputed marquee items dynamically combining all technologies and concepts.
 */
export const SKILLS_MARQUEE_ITEMS: MarqueeItem[] = getSkillsMarqueeItems();
export const SKILLS_TECHNOLOGIES = getSkillsTechnologies();
export const SKILLS_CONCEPTS = getSkillsConcepts();
