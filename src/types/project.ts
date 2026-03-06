export type ProjectArea = "Creative" | "Performance" | "Automation";

export type ProjectType = 
  | "Photography" 
  | "Video" 
  | "Social" 
  | "Landing" 
  | "Google Ads" 
  | "Meta Ads" 
  | "Email Marketing" 
  | "Python Automation" 
  | "AI Automation";

export type Project = {
  slug: string;
  title: string;
  year: number;
  area: ProjectArea;
  type: ProjectType;
  tags: string[]; // es: ["Landing", "CRO", "Meta Ads", "Python", "LLM"]
  summary: string; // 1–2 righe
  role: string; // es: "End-to-end" / "Creative + setup tracking" ecc.
  stack: string[]; // es: ["Figma", "GA4", "GTM", "Meta Ads", "Python"]
  publicLinks?: { label: string; url: string }[];
  coverImage: { src: string; alt: string };
  featured?: boolean;
  ndaSafe: true; // sempre true, serve per coerenza
  content?: string; // MDX content
  caseStudy?: {
    contesto: string;
    interventi: string[];
    risultati: string[];
  };
};

export type SkillLevel = "Base" | "Intermedio" | "Avanzato";

export type Skill = {
  category: "Design" | "Ads" | "Analytics" | "Automation" | "Dev";
  tool: string;
  level: SkillLevel;
  description: string;
};
