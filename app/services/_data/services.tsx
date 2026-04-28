import {
  Code,
  Smartphone,
  Cloud,
  Shield,
  Database,
  Palette,
  Cpu,
  BarChart,
} from "lucide-react";

export const services = [
  {
    icon: <Code className="w-10 h-10 text-white" />,
    title: "Web Development",
    description:
      "Custom web applications built with modern frameworks and technologies. Responsive, scalable, and optimized for performance.",
    features: [
      "React & Vue.js",
      "Node.js & Python",
      "RESTful APIs",
      "Progressive Web Apps",
    ],
  },
  {
    icon: <Smartphone className="w-10 h-10 text-white" />,
    title: "Mobile Development",
    description:
      "Native and cross-platform mobile applications that deliver exceptional user experiences on iOS and Android.",
    features: [
      "React Native",
      "Flutter",
      "Swift & Kotlin",
      "App Store Deployment",
    ],
  },
  {
    icon: <Cloud className="w-10 h-10 text-white" />,
    title: "Cloud Solutions",
    description:
      "Scalable cloud infrastructure and migration services using AWS, Azure, and Google Cloud Platform.",
    features: [
      "Cloud Migration",
      "DevOps & CI/CD",
      "Serverless Architecture",
      "Container Orchestration",
    ],
  },
  {
    icon: <Shield className="w-10 h-10 text-white" />,
    title: "Cybersecurity",
    description:
      "Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.",
    features: [
      "Security Audits",
      "Penetration Testing",
      "Compliance (GDPR, HIPAA)",
      "24/7 Monitoring",
    ],
  },
  {
    icon: <Database className="w-10 h-10 text-white" />,
    title: "Data Engineering",
    description:
      "Build robust data pipelines and warehouses to transform raw data into actionable business insights.",
    features: [
      "ETL Pipelines",
      "Data Warehousing",
      "Real-time Processing",
      "Big Data Solutions",
    ],
  },
  {
    icon: <Palette className="w-10 h-10 text-white" />,
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces designed with your users in mind. From wireframes to pixel-perfect designs.",
    features: [
      "User Research",
      "Wireframing & Prototyping",
      "Design Systems",
      "Usability Testing",
    ],
  },
  {
    icon: <Cpu className="w-10 h-10 text-white" />,
    title: "AI & Machine Learning",
    description:
      "Intelligent solutions powered by artificial intelligence and machine learning to automate and optimize processes.",
    features: [
      "Predictive Analytics",
      "Natural Language Processing",
      "Computer Vision",
      "Custom ML Models",
    ],
  },
  {
    icon: <BarChart className="w-10 h-10 text-white" />,
    title: "Business Intelligence",
    description:
      "Transform your data into strategic insights with advanced analytics and visualization tools.",
    features: [
      "Dashboard Development",
      "Data Visualization",
      "Predictive Modeling",
      "KPI Tracking",
    ],
  },
];
