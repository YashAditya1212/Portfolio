export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string | null;
  current?: boolean;
}

export const projects: Project[] = [
  {
    title: "GitOps CI/CD Pipeline",
    description:
      "Automated GitOps pipeline: GitHub → Jenkins → Maven → SonarQube → DockerHub → ArgoCD → Kubernetes.",
    tags: ["Docker", "Kubernetes", "DevOps", "ArgoCD", "SonarQube"],
    image: "/assets/project-gitops.svg",
    link: null,
    current: true,
  },
  {
    title: "Shadow",
    description: "Online car rental platform with a live booking flow.",
    tags: ["Frontend", "Backend", "Full Stack"],
    image: "/assets/project-shadow.jpg",
    link: null 
  },
  {
    title: "God's Eye",
    description: "CNN-based collision detection & emergency dispatch system.",
    tags: ["AI / ML", "Computer Vision", "Python"],
    image: "/assets/project-godseye.jpg",
    link: null,
  },
  {
    title: "MediSync",
    description: "Full-stack healthcare platform syncing patients across providers.",
    tags: ["Full Stack", "MERN", "Web Design"],
    image: "/assets/project-medisync.jpg",
    link: "https://github.com/YashAditya1212/MediSync-full-stack",
  },
  {
    title: "MedTube",
    description: "A YouTube-style video platform for uploading, streaming, and discovering content.",
    tags: ["Docker", "Kubernetes", "DevOps", "ArgoCD", "SonarQube"],
    image: "/assets/project-medtube.svg",
    link: null,
  },
  {
    title: "Flaired",
    description: "An educational platform for courses, learning paths, and student progress tracking.",
    tags: ["Docker", "Kubernetes", "DevOps", "ArgoCD", "SonarQube"],
    image: "/assets/project-flaired.jpg",
    link: null,
  },
  {
    title: "Currency Converter",
    description: "Real-time currency exchange lookup tool.",
    tags: ["JavaScript", "API", "Frontend"],
    image: "/assets/project-currency.jpg",
    link: "https://github.com/YashAditya1212/Currency-converter",
  },
  // {
  //   title: "Weather Forecast",
  //   description: "Live weather lookup with a clean, glassy interface.",
  //   tags: ["JavaScript", "API", "Frontend"],
  //   image: "/assets/project-weather.jpg",
  //   link: null,
  // },
  {
    title: "Logistics & Shipment",
    description: "Tracking and management system for freight logistics.",
    tags: ["Full Stack", "Web Design"],
    image: "/assets/project-logistics.jpg",
    link: "https://github.com/YashAditya1212/Logistics-and-shipment",
  },
];
