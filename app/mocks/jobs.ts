export interface IJobPosting {
  id: string; // A unique identifier for the listing
  title: string;
  company: {
    name: string;
    logoUrl: string; // URL to the company logo
    shortName: string; // Shortened name for the logo icon (e.g., "ZP")
  };
  isFeatured: boolean;
  walkIn: {
    isWalkIn: boolean;
    date: string; // Standardized date format (e.g., 'YYYY-MM-DD')
    displayDate: string; // Text date as shown in the image
    time: string; // e.g., '10 AM – 4 PM'
  };
  location: {
    city: string;
    area: string; // Specific location (e.g., 'MG Road')
  };
  tags: string[]; // Generic tags like ['Walk-in', 'Urgent']
  skills: string[]; // Specific technical skills like ['React.js', 'Redux']
  salary: {
    currency: string; // e.g., '₹'
    range: string; // e.g., '8 – 15 LPA'
    type: string; // e.g., 'per year'
  };
  detailsUrl: string; // Link to the full job details page
}

export const jobsList: IJobPosting[] = [
  {
    id: "zeta-react-101",
    title: "Senior React Developer",
    company: {
      name: "Zeta Products Pvt. Ltd.",
      logoUrl: "/path/to/zeta-logo.png",
      shortName: "ZP",
    },
    isFeatured: true,
    walkIn: {
      isWalkIn: true,
      date: "2025-04-29",
      displayDate: "Tuesday, 29 April 2025",
      time: "10 AM – 4 PM",
    },
    location: {
      city: "Bangalore",
      area: "MG Road",
    },
    tags: ["Walk-in", "Urgent"],
    skills: ["React.js", "Redux", "TypeScript", "REST APIs", "Git"],
    salary: {
      currency: "₹",
      range: "8 – 15 LPA",
      type: "per year",
    },
    detailsUrl: "/jobs/zeta-react-101",
  },
  {
    id: "tech-corp-nodejs-202",
    title: "Node.js Developer",
    company: {
      name: "Tech Corp Solutions",
      logoUrl: "/path/to/techcorp-logo.png",
      shortName: "TC",
    },
    isFeatured: false,
    walkIn: {
      isWalkIn: true,
      date: "2025-05-01",
      displayDate: "Thursday, 1 May 2025",
      time: "9 AM – 2 PM",
    },
    location: {
      city: "Bangalore",
      area: "Indiranagar",
    },
    tags: ["Walk-in"],
    skills: ["Node.js", "Express", "MongoDB", "REST APIs", "Docker"],
    salary: {
      currency: "₹",
      range: "10 – 18 LPA",
      type: "per year",
    },
    detailsUrl: "/jobs/tech-corp-nodejs-202",
  },
  {
    id: "innovate-design-ui-303",
    title: "UI/UX Designer",
    company: {
      name: "Innovate Design Studio",
      logoUrl: "/path/to/innovate-logo.png",
      shortName: "ID",
    },
    isFeatured: true,
    walkIn: {
      isWalkIn: false,
      date: "N/A",
      displayDate: "Apply by 15 May 2025",
      time: "N/A",
    },
    location: {
      city: "Bangalore",
      area: "Remote Friendly",
    },
    tags: ["Remote", "Featured"],
    skills: ["Figma", "Sketch", "Prototyping", "User Research"],
    salary: {
      currency: "₹",
      range: "12 – 20 LPA",
      type: "per year",
    },
    detailsUrl: "/jobs/innovate-design-ui-303",
  },

  {
    id: "v-nexus-301",
    title: "Senior Vue.js Engineer",
    company: {
      name: "VueNexus Systems",
      logoUrl: "/logos/vn.png",
      shortName: "VN",
    },
    isFeatured: true,
    walkIn: {
      isWalkIn: true,
      date: "2025-05-02",
      displayDate: "Friday, 02 May 2025",
      time: "10 AM – 3 PM",
    },
    location: { city: "Bangalore", area: "Electronic City" },
    tags: ["Walk-in", "Immediate Joiner"],
    skills: ["Vue.js 3", "Nuxt.js", "Pinia", "Tailwind CSS", "TypeScript"],
    salary: { currency: "₹", range: "12 – 22 LPA", type: "per year" },
    detailsUrl: "/jobs/v-nexus-301",
  },
  {
    id: "ai-flow-402",
    title: "AI Implementation Specialist",
    company: {
      name: "Flowstate AI",
      logoUrl: "/logos/fs.png",
      shortName: "FS",
    },
    isFeatured: true,
    walkIn: {
      isWalkIn: false,
      date: "N/A",
      displayDate: "Online Interview",
      time: "Flexible",
    },
    location: { city: "Bangalore", area: "HSR Layout" },
    tags: ["Remote Friendly", "AI-Native"],
    skills: [
      "Python",
      "LangChain",
      "OpenAI API",
      "Vector Databases",
      "Node.js",
    ],
    salary: { currency: "₹", range: "18 – 30 LPA", type: "per year" },
    detailsUrl: "/jobs/ai-flow-402",
  },
  {
    id: "flutter-lab-503",
    title: "Mobile App Developer (Flutter)",
    company: {
      name: "AppLab Dynamics",
      logoUrl: "/logos/ad.png",
      shortName: "AL",
    },
    isFeatured: false,
    walkIn: {
      isWalkIn: true,
      date: "2025-05-05",
      displayDate: "Monday, 05 May 2025",
      time: "11 AM – 5 PM",
    },
    location: { city: "Bangalore", area: "Koramangala" },
    tags: ["Walk-in", "Urgent"],
    skills: ["Flutter", "Dart", "Firebase", "BLoC", "REST APIs"],
    salary: { currency: "₹", range: "7 – 14 LPA", type: "per year" },
    detailsUrl: "/jobs/flutter-lab-503",
  },
  {
    id: "laravel-pro-604",
    title: "Backend Developer (PHP/Laravel)",
    company: {
      name: "ProCode Solutions",
      logoUrl: "/logos/ps.png",
      shortName: "PC",
    },
    isFeatured: false,
    walkIn: {
      isWalkIn: true,
      date: "2025-05-06",
      displayDate: "Tuesday, 06 May 2025",
      time: "10 AM – 4 PM",
    },
    location: { city: "Bangalore", area: "Manyata Tech Park" },
    tags: ["Walk-in"],
    skills: ["PHP 8.x", "Laravel", "MySQL", "Redis", "Docker"],
    salary: { currency: "₹", range: "9 – 16 LPA", type: "per year" },
    detailsUrl: "/jobs/laravel-pro-604",
  },
  {
    id: "next-gen-705",
    title: "Full Stack Next.js Developer",
    company: {
      name: "NextGen Media",
      logoUrl: "/logos/ng.png",
      shortName: "NG",
    },
    isFeatured: true,
    walkIn: {
      isWalkIn: false,
      date: "N/A",
      displayDate: "Apply via Portal",
      time: "N/A",
    },
    location: { city: "Bangalore", area: "Whitefield" },
    tags: ["Featured", "High Growth"],
    skills: ["Next.js", "React", "Prisma", "PostgreSQL", "AWS"],
    salary: { currency: "₹", range: "15 – 25 LPA", type: "per year" },
    detailsUrl: "/jobs/next-gen-705",
  },
  {
    id: "pixel-perf-806",
    title: "Frontend UI Architect",
    company: {
      name: "Pixel Perfect UI",
      logoUrl: "/logos/pp.png",
      shortName: "PP",
    },
    isFeatured: false,
    walkIn: {
      isWalkIn: true,
      date: "2025-05-08",
      displayDate: "Thursday, 08 May 2025",
      time: "9 AM – 1 PM",
    },
    location: { city: "Bangalore", area: "Indiranagar" },
    tags: ["Walk-in", "UI Focus"],
    skills: ["GSAP", "Figma to Code", "Three.js", "CSS3 Animation", "React"],
    salary: { currency: "₹", range: "14 – 24 LPA", type: "per year" },
    detailsUrl: "/jobs/pixel-perf-806",
  },
  {
    id: "data-bridge-907",
    title: "Python Data Engineer",
    company: {
      name: "DataBridge Corp",
      logoUrl: "/logos/db.png",
      shortName: "DB",
    },
    isFeatured: false,
    walkIn: {
      isWalkIn: true,
      date: "2025-05-09",
      displayDate: "Friday, 09 May 2025",
      time: "10 AM – 4 PM",
    },
    location: { city: "Bangalore", area: "BTM Layout" },
    tags: ["Walk-in"],
    skills: ["Python", "Pandas", "PySpark", "SQL", "Airflow"],
    salary: { currency: "₹", range: "11 – 20 LPA", type: "per year" },
    detailsUrl: "/jobs/data-bridge-907",
  },
  {
    id: "devops-stack-1008",
    title: "DevOps Engineer",
    company: {
      name: "StackCloud Inc",
      logoUrl: "/logos/sc.png",
      shortName: "SC",
    },
    isFeatured: true,
    walkIn: {
      isWalkIn: false,
      date: "N/A",
      displayDate: "Rolling Basis",
      time: "N/A",
    },
    location: { city: "Bangalore", area: "Marathahalli" },
    tags: ["Hybrid", "Urgent"],
    skills: ["Kubernetes", "Terraform", "CI/CD", "Azure", "Python"],
    salary: { currency: "₹", range: "16 – 28 LPA", type: "per year" },
    detailsUrl: "/jobs/devops-stack-1008",
  },
  {
    id: "qa-auto-1109",
    title: "Automation QA Lead",
    company: {
      name: "TestRig Systems",
      logoUrl: "/logos/tr.png",
      shortName: "TR",
    },
    isFeatured: false,
    walkIn: {
      isWalkIn: true,
      date: "2025-05-12",
      displayDate: "Monday, 12 May 2025",
      time: "10 AM – 5 PM",
    },
    location: { city: "Bangalore", area: "Bannerghatta Road" },
    tags: ["Walk-in"],
    skills: ["Playwright", "Cypress", "Selenium", "JavaScript", "Jest"],
    salary: { currency: "₹", range: "8 – 15 LPA", type: "per year" },
    detailsUrl: "/jobs/qa-auto-1109",
  },
  {
    id: "cyber-sec-1210",
    title: "Security Engineer",
    company: { name: "CyberDefend", logoUrl: "/logos/cd.png", shortName: "CD" },
    isFeatured: true,
    walkIn: {
      isWalkIn: false,
      date: "N/A",
      displayDate: "Invite Only",
      time: "N/A",
    },
    location: { city: "Bangalore", area: "Jayanagar" },
    tags: ["Highly Urgent", "Featured"],
    skills: [
      "Pen Testing",
      "OWASP",
      "Cloud Security",
      "Go",
      "Network Security",
    ],
    salary: { currency: "₹", range: "20 – 35 LPA", type: "per year" },
    detailsUrl: "/jobs/cyber-sec-1210",
  },
  {
    id: "fin-tech-1311",
    title: "Java Backend Developer",
    company: {
      name: "FinFlow Banking",
      logoUrl: "/logos/ff.png",
      shortName: "FF",
    },
    isFeatured: false,
    walkIn: {
      isWalkIn: true,
      date: "2025-05-14",
      displayDate: "Wednesday, 14 May 2025",
      time: "9 AM – 3 PM",
    },
    location: { city: "Bangalore", area: "Hebbal" },
    tags: ["Walk-in", "Banking"],
    skills: ["Java 17", "Spring Boot", "Microservices", "Kafka", "Hibernate"],
    salary: { currency: "₹", range: "12 – 24 LPA", type: "per year" },
    detailsUrl: "/jobs/fin-tech-1311",
  },
  {
    id: "swift-apps-1412",
    title: "iOS Developer",
    company: {
      name: "Swiftly Apps",
      logoUrl: "/logos/sa.png",
      shortName: "SA",
    },
    isFeatured: false,
    walkIn: {
      isWalkIn: true,
      date: "2025-05-15",
      displayDate: "Thursday, 15 May 2025",
      time: "10 AM – 4 PM",
    },
    location: { city: "Bangalore", area: "Malleshwaram" },
    tags: ["Walk-in"],
    skills: ["Swift", "SwiftUI", "Combine", "CoreData", "Unit Testing"],
    salary: { currency: "₹", range: "10 – 19 LPA", type: "per year" },
    detailsUrl: "/jobs/swift-apps-1412",
  },
  {
    id: "m-stack-1513",
    title: "MERN Stack Developer",
    company: {
      name: "Modern Stack Labs",
      logoUrl: "/logos/ms.png",
      shortName: "MS",
    },
    isFeatured: true,
    walkIn: {
      isWalkIn: true,
      date: "2025-05-16",
      displayDate: "Friday, 16 May 2025",
      time: "11 AM – 4 PM",
    },
    location: { city: "Bangalore", area: "Richmond Town" },
    tags: ["Walk-in", "Startup"],
    skills: ["MongoDB", "Express", "React", "Node.js", "Redux Toolkit"],
    salary: { currency: "₹", range: "6 – 12 LPA", type: "per year" },
    detailsUrl: "/jobs/m-stack-1513",
  },
  {
    id: "cloud-native-1614",
    title: "Cloud Native Developer",
    company: { name: "CloudBound", logoUrl: "/logos/cb.png", shortName: "CB" },
    isFeatured: false,
    walkIn: {
      isWalkIn: true,
      date: "2025-05-19",
      displayDate: "Monday, 19 May 2025",
      time: "10 AM – 4 PM",
    },
    location: { city: "Bangalore", area: "Bellandur" },
    tags: ["Walk-in"],
    skills: ["Go", "Docker", "Kubernetes", "gRPC", "Prometheus"],
    salary: { currency: "₹", range: "14 – 26 LPA", type: "per year" },
    detailsUrl: "/jobs/cloud-native-1614",
  },
  {
    id: "node-master-1715",
    title: "Lead Node.js Developer",
    company: {
      name: "Backend Masters",
      logoUrl: "/logos/bm.png",
      shortName: "BM",
    },
    isFeatured: true,
    walkIn: {
      isWalkIn: false,
      date: "N/A",
      displayDate: "Referral Only",
      time: "N/A",
    },
    location: { city: "Bangalore", area: "Vasanth Nagar" },
    tags: ["Lead Role", "Equity Offered"],
    skills: ["Node.js", "TypeScript", "NestJS", "GraphQL", "Redis"],
    salary: { currency: "₹", range: "25 – 45 LPA", type: "per year" },
    detailsUrl: "/jobs/node-master-1715",
  },
];
