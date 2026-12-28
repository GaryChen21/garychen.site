// Import icons from the icons directory
import type { ComponentType } from "react";
import {
  Figma,
  Github,
  Google,
  Gradio,
  HackerNews,
  Html5,
  Jupyter,
  NextJS,
  Node,
  Openai,
  Opencv,
  Python,
  ReactJS,
  Tailwindcss,
  Telegram,
  Threads,
  Typescript,
  Vercel,
  BusinessAnalysis,
  PencilRuler,
} from "./icons";

// Define the Icon type interface
// SvgIcon: SVG component for the technology icon
// title: Display name of the technology
export type Icon = {
  SvgIcon: ComponentType<{ className?: string }>;
  title: string;
};

// Available project categories used for filtering
export type ProjectCategory =
  | "AI & Automation"
  | "Web App"
  | "Business System"
  | "E-Commerce"
  | "Landing Page"
  | "Template"
  | "Creative";

// Ordered list of categories for filter controls
export const ProjectCategories: Array<ProjectCategory> = [
  "AI & Automation",
  "Web App",
  "Business System",
];

// Define the Project type interface
// title: Name of the project
// category: Main category of the project
// description: Brief explanation of the project
// urlDirect: Optional live demo URL
// linkText: Optional label for the demo link button (defaults apply per UI)
// srcImage: Path to project screenshot/image
// tags: Optional array of project categories/keywords
// icons: Array of technology icons used in the project
export type Project = {
  title: string;
  category: ProjectCategory;
  description: string;
  urlDirect?: string;
  linkText?: string;
  srcImage: string;
  tags?: Array<string>;
  icons: Array<Icon>;
};

// Export array of projects data
export const Projects: Array<Project> = [
  {
    title: "Dead Internet Lab",
    category: "AI & Automation",
    description:
      "Dead Internet Lab is an interactive 14-agent synthetic social network observatory that measures how deterministic feed-ranking algorithms (Chronological, Outrage Max, Echo Chamber, Bridge / Diversity, or custom live weights) shift opinion polarization, rumor spread, and cross-tribe engagement. Built with Next.js, TypeScript, and Zod schema guardrails, it separates deterministic ranking math from LLM agent actions and supports Bring Your Own Key (BYOK) Gemini runs alongside reproducible pre-computed replays and automated evaluation benchmarks.",
    urlDirect: "https://deadinternet.garychen.site",
    linkText: "Visit Live Lab",
    srcImage: "./img/projects/dead-internet-lab.jpg",
    tags: ["Multi-Agent Simulation", "Feed Algorithms", "Gemini API", "Next.js", "Observatory"],
    icons: [
      {
        SvgIcon: NextJS,
        title: "Next.js",
      },
      {
        SvgIcon: ReactJS,
        title: "React",
      },
      {
        SvgIcon: Typescript,
        title: "TypeScript",
      },
      {
        SvgIcon: Tailwindcss,
        title: "Tailwind CSS",
      },
      {
        SvgIcon: Google,
        title: "Gemini API",
      },
      {
        SvgIcon: Vercel,
        title: "Vercel",
      },
    ],
  },
  {
    title: "VIVASA",
    category: "Web App",
    description:
      "VIVASA is a 2-player offline co-op psychological horror point-and-click web game built to run completely in the browser with zero backend required. One player explores Dipta, a sunlit room that feels subtly wrong underneath, while the other navigates Timira, the exact same room decayed into darkness, solving asymmetrical puzzles together through conversation. It features bilingual Indonesian and English support, hand-painted gouache and charcoal rooms across 5 chapters, tactile close-up props, and procedural Web Audio soundscapes.",
    urlDirect: "https://vivasa.garychen.site",
    linkText: "Play Live",
    srcImage: "./img/projects/vivasa.jpg",
    tags: ["Co-op Game", "Point & Click", "Psychological Horror", "React", "Web Audio"],
    icons: [
      {
        SvgIcon: ReactJS,
        title: "React",
      },
      {
        SvgIcon: Typescript,
        title: "TypeScript",
      },
      {
        SvgIcon: Html5,
        title: "HTML5",
      },
      {
        SvgIcon: Vercel,
        title: "Vercel",
      },
      {
        SvgIcon: Github,
        title: "GitHub",
      },
    ],
  },
  {
    title: "Unbloat",
    category: "AI & Automation",
    description:
      "Unbloat is a lossless context firewall for AI coding agents that cuts cumulative input token replay by 67.7% to 90.4% with zero lost lines. It folds bulky logs, diffs, and tool output into a line-indexed digest while keeping every original UTF-8 byte in a local vault for verbatim retrieval, and prices the 5-minute prompt cache before recommending compaction. Built with zero required dependencies, it runs as an Agent Skill, MCP server, stdio proxy, HTTP proxy, and CLI across Claude Code, Cursor, Antigravity, Codex, and other MCP-capable agents.",
    urlDirect: "https://github.com/GaryChen21/unbloat",
    linkText: "View on GitHub",
    srcImage: "./img/projects/unbloat.jpg",
    tags: ["Context Firewall", "MCP Server", "Agent Skill", "Prompt Caching", "CLI"],
    icons: [
      {
        SvgIcon: Python,
        title: "Python",
      },
      {
        SvgIcon: Node,
        title: "Node.js",
      },
      {
        SvgIcon: Openai,
        title: "LLM / MCP",
      },
      {
        SvgIcon: Github,
        title: "GitHub",
      },
    ],
  },
  {
    title: "Aphrydite AI",
    category: "AI & Automation",
    description:
      "Aphrydite AI is a sophisticated Telegram bot designed to fetch real time news and automatically publish compiled updates directly to Threads. It streamlines content curation by providing users with instant access to the latest information without leaving their chat interface. The system ensures seamless integration between messaging and microblogging platforms.",
    urlDirect: "./img/projects/aphrydite-ai-demo.mp4",
    linkText: "Visit Video Demo",
    srcImage: "./img/projects/aphrydite-ai.jpg",
    tags: ["Telegram Bot", "News Aggregation", "Threads", "Automation"],
    icons: [
      {
        SvgIcon: Python,
        title: "Python",
      },
      {
        SvgIcon: Telegram,
        title: "Telegram API",
      },
      {
        SvgIcon: Threads,
        title: "Threads API",
      },
      {
        SvgIcon: Openai,
        title: "LLM",
      },
      {
        SvgIcon: Html5,
        title: "HTML",
      },
    ],
  },
  {
    title: "CoffeeVision Pro",
    category: "AI & Automation",
    description:
      "CoffeeVision Pro is a computer vision prototype engineered to classify the quality of raw coffee beans. Although currently limited by a restricted dataset size, the model demonstrates significant foundational capability. Considering Indonesia is one of the largest coffee producers globally, expanding this project with a more comprehensive dataset holds immense potential to revolutionize local agricultural quality control and boost the national coffee industry.",
    urlDirect: "https://huggingface.co/spaces/GaryChennn/hehecoffeee",
    linkText: "Visit Demo",
    srcImage: "./img/projects/coffee-vision-pro.jpg",
    tags: ["Computer Vision", "Classification", "Agriculture", "Machine Learning"],
    icons: [
      {
        SvgIcon: Python,
        title: "Python",
      },
      {
        SvgIcon: Jupyter,
        title: "Jupyter Notebook",
      },
      {
        SvgIcon: Opencv,
        title: "OpenCV",
      },
      {
        SvgIcon: Gradio,
        title: "Gradio Web",
      },
      {
        SvgIcon: Html5,
        title: "HTML",
      },
    ],
  },
  {
    title: "AKANG",
    category: "Business System",
    description:
      "AKANG is a modern livestock asset management platform conceptualized to help farmers efficiently track and manage their cattle. Originally developed as a comprehensive business plan project, it proposes a structured digital solution to modernize traditional farming practices. This innovative proposal successfully advanced to the semi finals of the Binus Startup Vaganza competition.",
    urlDirect: "https://linktr.ee/AKANG_BiSi",
    linkText: "Visit Project",
    srcImage: "./img/projects/akang-aset-kandang.jpg",
    tags: ["Livestock Management", "Business Plan", "Startup Competition", "UI/UX"],
    icons: [
      {
        SvgIcon: Figma,
        title: "Figma",
      },
      {
        SvgIcon: BusinessAnalysis,
        title: "Business Analysis",
      },
      {
        SvgIcon: PencilRuler,
        title: "UI/UX Design",
      },
    ],
  },
  {
    title: "TechSignal Intelligence",
    category: "AI & Automation",
    description:
      "TechSignal Intelligence is an automated analytics platform that captures real-time technology discussions from Hacker News. As the AI Engineer for this team project, I developed a Telegram bot to trigger the pipeline and integrated a custom LLM API to analyze emerging trends and community sentiment. I also designed a robust partial-failure recovery mechanism, ensuring raw data is preserved even when AI analysis timeouts occur. The processed data is then loaded into PostgreSQL and feeds into a full analytics stack—spanning Apache Spark, Google BigQuery, and Tableau—managed collaboratively to deliver end-to-end actionable trend intelligence.",
    urlDirect: "./img/projects/techsignal-demo.mp4",
    linkText: "Visit Video Demo",
    srcImage: "./img/projects/techsignal-intelligence.jpeg",
    tags: ["Hacker News", "Telegram Bot", "LLM", "Data Pipeline", "Sentiment Analysis", "Analytics"],
    icons: [
      {
        SvgIcon: Python,
        title: "Python",
      },
      {
        SvgIcon: Telegram,
        title: "Telegram Bot",
      },
      {
        SvgIcon: Openai,
        title: "LLM API",
      },
      {
        SvgIcon: HackerNews,
        title: "HackerNews API",
      },
    ],
  },
];
