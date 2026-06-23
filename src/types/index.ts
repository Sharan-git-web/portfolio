export interface ProjectData {
  id: number;
  title: string;
  category: string;
  description: string;
  tech: string[];
  highlights: string[];
  aiCapabilities?: string[];
  featured: boolean;
  image?: string;
  gradient?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface JourneyStep {
  id: string;
  title: string;
  desc: string;
}

export interface ContactLink {
  label: string;
  value: string;
  url: string;
  icon?: string;
}
