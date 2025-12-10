import { Project, Experience, Skill, Certificate } from './types';
import { 
  Code2, Database, Cloud, Terminal, 
  Smartphone, Globe, Server, LayoutTemplate, 
  GitBranch, Cpu, Layers, Braces, 
  Atom, FileJson, Container, ShieldCheck,
  Zap, Users, BarChart3, Star, Timer, Target,
  BookOpen, Brain, Briefcase, Award, MonitorSmartphone,
  ShoppingCart, Lock, Share2, Box
} from 'lucide-react';

export const personalData = {
  name: "Suchandra Etti",
  role: "Full-Stack Software Developer",
  email: "snvvs369@gmail.com",
  phone: "+91 7989635988",
  location: "Aditya Engineering College, India",
  socials: {
    github: "https://github.com/SnvvSuchandraEtti",
    linkedin: "https://linkedin.com/in/suchandra-etti",
    twitter: "https://twitter.com/snvvs369",
    resume: "#" 
  },
  bio: "Final-year Computer Science and Engineering student at Aditya Engineering College with proven expertise in full-stack software development and mobile application engineering. Proficient in Flutter, ReactJS, and Java frameworks with experience delivering multiple client projects in agile environments. Consistently improved application performance by 20% while reducing development cycles through efficient code optimization.",
  stats: {
    projects: "10+",
    certifications: "40+",
    problemsSolved: "500+",
    hackathons: "5+",
    experience: "1 Year+"
  },
  education: [
    {
      degree: "B.Tech - Computer Science & Engineering",
      institution: "Aditya Engineering College",
      year: "2022 - Present"
    },
    {
      degree: "Intermediate - MPC",
      institution: "Aditya Junior College",
      year: "2021 - 2022"
    }
  ],
  skills: [
    // Languages
    { name: "Python", category: "Languages", proficiency: 90, icon: FileJson, color: "#3776AB" },
    { name: "Java", category: "Languages", proficiency: 85, icon: Code2, color: "#007396" },
    { name: "C / C++", category: "Languages", proficiency: 80, icon: Cpu, color: "#00599C" },
    { name: "JavaScript", category: "Languages", proficiency: 88, icon: Braces, color: "#F7DF1E" },
    { name: "PL/SQL", category: "Languages", proficiency: 75, icon: Database, color: "#F29111" },
    { name: "R", category: "Languages", proficiency: 70, icon: BarChart3, color: "#276DC3" },
    
    // Frameworks & Libraries
    { name: "Flutter", category: "Frameworks", proficiency: 95, icon: Smartphone, color: "#02569B" },
    { name: "ReactJS", category: "Frameworks", proficiency: 90, icon: Atom, color: "#61DAFB" },
    { name: "Node.js", category: "Frameworks", proficiency: 85, icon: Server, color: "#339933" },
    { name: "Express.js", category: "Frameworks", proficiency: 82, icon: Globe, color: "#000000" },
    { name: "Bootstrap", category: "Frameworks", proficiency: 85, icon: LayoutTemplate, color: "#7952B3" },
    
    // Databases & Cloud
    { name: "MongoDB", category: "Cloud/DB", proficiency: 80, icon: Database, color: "#47A248" },
    { name: "Firebase", category: "Cloud/DB", proficiency: 90, icon: Zap, color: "#FFCA28" },
    { name: "MySQL", category: "Cloud/DB", proficiency: 85, icon: Database, color: "#4479A1" },
    { name: "AWS", category: "Cloud/DB", proficiency: 70, icon: Cloud, color: "#FF9900" },

    // Fundamentals
    { name: "OOPs", category: "Fundamentals", proficiency: 90, icon: Box, color: "#E040FB" },
    { name: "DBMS", category: "Fundamentals", proficiency: 85, icon: Database, color: "#E040FB" },
    { name: "OS", category: "Fundamentals", proficiency: 80, icon: MonitorSmartphone, color: "#E040FB" },

    // Developer Tools
    { name: "VS Code", category: "Tools", proficiency: 95, icon: Terminal, color: "#007ACC" },
    { name: "Android Studio", category: "Tools", proficiency: 85, icon: Smartphone, color: "#3DDC84" },
    { name: "GitHub", category: "Tools", proficiency: 90, icon: GitBranch, color: "#181717" },
    { name: "Figma", category: "Tools", proficiency: 80, icon: LayoutTemplate, color: "#F24E1E" },
    { name: "Postman", category: "Tools", proficiency: 85, icon: Layers, color: "#FF6C37" },
  ] as Skill[],
  projects: [
    {
      id: "hoot-2.0",
      title: "HOOT 2.0 - EdTech App",
      category: "EdTech",
      description: "Architected EdTech platform boosting engagement by 45% for 10k+ users.",
      fullDescription: "HOOT 2.0 is a comprehensive EdTech platform designed with RESTful APIs. It successfully increased user engagement by 45% and currently supports 10,000+ concurrent global users. I optimized application performance through state management implementation, API response caching, and responsive design patterns. Additionally, I launched automated testing frameworks achieving 95% code coverage, reducing production defects by 30%.",
      technologies: ["React", "Node.js", "RESTful APIs", "State Management", "Automated Testing"],
      imageUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1974&auto=format&fit=crop",
      date: "March 2025",
      repoUrl: "https://github.com/SnvvSuchandraEtti",
      stats: [
        { label: "Concurrent Users", value: "10,000+", icon: "Users" },
        { label: "Engagement", value: "+45%", icon: "BarChart3" },
        { label: "Defect Reduction", value: "30%", icon: "ShieldCheck" }
      ],
      features: [
        "Scalable RESTful API Architecture",
        "Automated Testing (95% coverage)",
        "Advanced State Management",
        "API Response Caching"
      ]
    },
    {
      id: "aclub",
      title: "ACLUB - College Management",
      category: "Mobile App",
      description: "College club management app increasing workflow efficiency by 65%.",
      fullDescription: "Developed a comprehensive mobile application with a Firebase backend for college club management. The app increased administrative workflow efficiency by 65% and event participation rates by 40% through Material Design UI/UX implementation and custom animations. Built a real-time notifications system with role-based authentication, achieving 98% positive feedback.",
      technologies: ["Flutter", "Firebase", "Material Design", "Role-based Auth"],
      imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop",
      date: "January 2025",
      repoUrl: "https://github.com/SnvvSuchandraEtti",
      stats: [
        { label: "Efficiency", value: "+65%", icon: "Zap" },
        { label: "Participation", value: "+40%", icon: "Users" },
        { label: "Feedback", value: "98% +ve", icon: "Star" }
      ],
      features: [
        "Real-time Notifications",
        "Role-based Authentication",
        "Custom Animations",
        "Event Participation Tracking"
      ]
    },
    {
      id: "s-track",
      title: "S-TRACK - Profile Tracking",
      category: "Web App",
      description: "Profile tracking app reducing admin overhead by 70% for 18,000+ users.",
      fullDescription: "Engineered an app with role-based authentication, reducing administrative overhead by 70% while serving 18,000+ users. The system streamlines the tracking of student and staff profiles, ensuring data integrity and quick access.",
      technologies: ["Role-based Auth", "Database Management", "Web Technologies"],
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
      date: "November 2024",
      repoUrl: "https://github.com/SnvvSuchandraEtti",
      stats: [
        { label: "Admin Overhead", value: "-70%", icon: "Timer" },
        { label: "Users Served", value: "18,000+", icon: "Users" },
        { label: "Uptime", value: "99.9%", icon: "Activity" }
      ],
      features: [
        "Role-Based Authentication",
        "Large Scale User Management",
        "Data Integrity Protocols",
        "Admin Dashboard"
      ]
    },
    {
      id: "aibg-rm",
      title: "AI Image Background Remover",
      category: "AI/ML",
      description: "AI web app with 95% accuracy handling 1,000+ daily requests.",
      fullDescription: "Built a web application with 95% accuracy in image processing, handling 1,000+ daily requests with 60% faster performance. Utilizes advanced machine learning models to detect foreground subjects and remove backgrounds seamlessly.",
      technologies: ["Python", "AI/ML", "Image Processing", "Web API"],
      imageUrl: "https://images.unsplash.com/photo-1633412802994-5c058f151b66?q=80&w=2070&auto=format&fit=crop",
      date: "October 2024",
      stats: [
        { label: "Accuracy", value: "95%", icon: "Target" },
        { label: "Daily Requests", value: "1,000+", icon: "Activity" },
        { label: "Speed", value: "60% Faster", icon: "Zap" }
      ],
      features: [
        "High Accuracy Edge Detection",
        "Batch Processing",
        "API Integration",
        "Low Latency Response"
      ]
    },
    {
      id: "viggiemart",
      title: "VIGGIEMART - Farmer Market",
      category: "Marketplace",
      description: "Farmer-to-buyer marketplace enabling real-time bidding.",
      fullDescription: "Engineered a farmer-to-buyer marketplace app during SIH, enabling real-time bidding for fair pricing on vegetables and rice. This platform aims to eliminate middlemen and provide better profits for farmers.",
      technologies: ["Flutter", "Real-time DB", "Geolocation"],
      imageUrl: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=2070&auto=format&fit=crop",
      date: "September 2024",
      stats: [
        { label: "Impact", value: "Social", icon: "Users" },
        { label: "Pricing", value: "Fair", icon: "Star" },
        { label: "Real-time", value: "Bidding", icon: "Timer" }
      ],
      features: [
        "Real-time Bidding System",
        "Farmer-Buyer Direct Connect",
        "Fair Pricing Algorithms",
        "Marketplace Logic"
      ]
    }
  ] as Project[],
  experience: [
    {
      id: "exp-1",
      role: "Flutter Internship",
      company: "Technical Hub",
      duration: "June 2024 - July 2024",
      description: "Engineered enterprise-class Java Application and Flutter E-commerce platform with Firebase authentication, delivering 40% performance optimization through state management while collaborating in agile environments with 95% sprint completion rate.",
      mentor: "Venkata Krishna sir, Vasanth sir",
      skills: ["Flutter", "Java", "Firebase", "State Management", "Agile"],
      logo: "https://technicalhub.io/static/media/logo.88b26099.png"
    },
    {
      id: "exp-2",
      role: "Java Internship",
      company: "Technical Hub",
      duration: "April 2024 - April 2024",
      description: "Architected a Java-based enterprise with multi-threaded data processing that achieved 70% efficiency improvement by interactive dashboards, and dynamic filtering, transforming complex student data into actionable insights with 60% faster retrieval rates.",
      mentor: "Pavan sir",
      skills: ["Java", "Multi-threading", "Data Processing", "Dashboard APIs"]
    },
    {
      id: "exp-3",
      role: "Professional Development",
      company: "Technical Hub",
      duration: "August 2023 - Present",
      description: "Completed intensive 12-month technical apprenticeship, mastering 7+ programming languages while delivering 5 client projects with 100% satisfaction rate as Junior Developer. Implemented version control systems, CI/CD & development methodologies.",
      skills: ["Full Stack", "CI/CD", "Version Control", "Client Management"]
    }
  ] as Experience[],
  certificates: [
    {
      id: "aws-ccp",
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2023",
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
    },
    {
      id: "redhat",
      title: "Redhat Cybersecurity",
      issuer: "Redhat",
      date: "2023",
      imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "ccna",
      title: "CCNAv7",
      issuer: "Cisco",
      date: "2023",
      imageUrl: "https://images.unsplash.com/photo-1544197150-b99a580bbcbf?q=80&w=2071&auto=format&fit=crop"
    },
    {
      id: "nptel",
      title: "Privacy and Security in Online Social Media",
      issuer: "NPTEL",
      date: "2023",
      imageUrl: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?q=80&w=2074&auto=format&fit=crop"
    },
    {
      id: "postman",
      title: "Postman API Fundamentals Student Expert",
      issuer: "Postman",
      date: "2023",
      imageUrl: "https://images.unsplash.com/photo-1623282033815-40b05d96c903?q=80&w=2070&auto=format&fit=crop"
    }
  ] as Certificate[]
};
