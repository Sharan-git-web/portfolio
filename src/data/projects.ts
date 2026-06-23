import { ProjectData } from "@/types";

export const projects: ProjectData[] = [
  {
    id: 3,
    title: "Multi-Agent System",
    category: "AI Engineering",
    description: "A collaborative AI platform where multiple specialized agents work together using large language models, APIs, and reasoning workflows to solve complex user tasks autonomously.",
    tech: ["LangChain", "LLMs", "Streamlit", "APIs"],
    highlights: [],
    featured: true,
    image: "/multi-research.jpeg",
    liveUrl: "https://mutli-agent-research-system.streamlit.app/",
    githubUrl: "https://github.com/Sharan-git-web/Mutli-agent-research-system"
  },
  {
    id: 2,
    title: "FinSight",
    category: "AI & Fintech",
    description: "An AI-powered financial analytics platform that helps users track spending habits, visualize financial trends, and generate actionable insights for smarter decision-making.",
    tech: ["React", "Node.js", "Express.js", "Supabase"],
    highlights: [],
    featured: false,
    image: "/finsights.png",
    liveUrl: "https://finsights-ki8r.vercel.app/",
    githubUrl: "https://github.com/Sharan-git-web/finsights"
  },
  {
    id: 1,
    title: "Hostel Management System",
    category: "SaaS & Full Stack",
    description: "A modern hostel management platform that streamlines room allocation, occupancy tracking, student records, and administrative workflows through a secure cloud-based dashboard.",
    tech: ["Next.js", "React", "Supabase", "PostgreSQL"],
    highlights: [],
    featured: false,
    image: "/hms.jpeg",
    liveUrl: "https://www.sriadithyahostels.in/",
    githubUrl: "https://github.com/Shivaprakash001/hms"
  },
  {
    id: 4,
    title: "SplitUp",
    category: "Full Stack Product",
    description: "A modern expense-sharing application that simplifies group payments, trip expenses, and roommate settlements with real-time balance tracking and intuitive user experience.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    highlights: [],
    featured: false,
    image: "/splitup.jpeg",
    liveUrl: "https://splitup-pi.vercel.app/",
    githubUrl: "https://github.com/Sharan-git-web/Splitup"
  }
];
