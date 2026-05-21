export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  companyName: string;
  service: string;
  marketingBudget?: string;
  notes?: string;
  date: string;
  qualifiedStatus: "New" | "Qualified" | "High Merit" | "Nurturing";
  aiInsights: string;
  status: "active" | "archived";
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  slug: string;
  category: "AI Marketing" | "Web Dev" | "SEO" | "Conversion";
  readTime: string;
  date: string;
  views: number;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: "SaaS" | "E-commerce" | "Corporate" | "Healthcare" | "Real Estate" | "Export";
  subtitle: string;
  image: string;
  client: string;
  metrics: { label: string; value: string; glow?: boolean }[];
  description: string;
  challenges: string;
  solutions: string;
  beforeUrl: string;
  afterUrl: string;
}
