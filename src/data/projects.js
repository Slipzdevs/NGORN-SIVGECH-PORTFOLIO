// Add one object per project. Empty array => designed empty state is shown.
// category: "Web" | "Frontend" | "Backend" | "Database" | anything else (grouped as "Other")
// import keiImg from "../../public/projects/kei.png";

export const projects = [
  // {
  //   id: "unique-id", title: "KEI Computer Store", description: "Short description",
  //   longDescription: "", category: "Backend", technologies: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
  //   image: "", github: "https://github.com/...", demo: "",
  //   featured: true, problem: "", solution: "", features: [], lessons: [], challenges: [],
  // },

  {
    id: "kei-computer-store",
    title: "KEI Computer Store",
    description:
      "A computer store product showcase website built to help customers explore available products before visiting the physical store.",
    longDescription:
      "A client project designed for a computer store to showcase its products online. Customers can browse computer products, view product information, and check details such as price, brand, condition, and availability. The project also includes an admin interface for managing products.",
    category: "Web",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
    image: "projects/kei.png",
    github: "https://github.com/Slipzdevs/KEI-Computer-Store",
    demo: "https://kei-computer-store.vercel.app/",
    featured: true,
    problem:
      "The store needed a way to display its computer products online so customers could explore available items without having to visit the store first.",
    solution:
      "Developed a responsive product showcase website with product information and an admin management interface, allowing the store to maintain its product catalog online.",
    features: [
      "Product catalog and product details",
      "Product prices and condition (new or second-hand)",
      "Brand and stock information",
      "Admin product management",
      "Product image management",
      "Responsive layout for mobile and desktop",
    ],
  },

  {
    id: "selfie-booth",
    title: "Selfie Booth",
    description:
      "An interactive browser-based photo booth that lets users capture photos, apply filters, add stickers, and create photo strips.",
    longDescription:
      "A web-based photo booth application designed to provide an interactive photography experience directly in the browser. Users can access their camera, customize photos with filters and stickers, create photo-strip layouts, and keep their photos in a local gallery.",
    category: "Web",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js"],
    image: "projects/selfiebooth.png",
    github: "https://github.com/Slipzdevs/Selfie-Booth",
    demo: "https://selfie-booth-delta.vercel.app/",
    featured: false,
    problem:
      "Users need an accessible way to capture and customize photo-booth pictures without installing a separate application.",
    solution:
      "Built a browser-based photo booth with camera access, photo customization tools, photo-strip layouts, and a local gallery.",
    features: [
      "Browser camera access",
      "Photo filters",
      "Sticker customization",
      "Photo-strip layouts",
      "Local photo gallery",
    ],
  },

  {
    id: "personal-portfolio",
    title: "Personal Portfolio Website",
    description:
      "A responsive personal portfolio website showcasing my skills, projects, education, and journey as a Computer Science student.",
    longDescription:
      "Designed and developed a personal portfolio website to present my technical skills, completed projects, and academic background. The website provides a responsive experience across desktop and mobile devices, with theme switching and interactive sections.",
    category: "Frontend",
    status: "Actively Maintained",
    challenges: [
      "Managing browser camera permissions",
      "Handling photo customization",
    ],
    lessons: [
      "Working with browser media APIs",
      "Managing React component state",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "Lucide React",
    ],
    image: "projects/portfolio.png",
    github: "https://github.com/Slipzdevs/NGORN-SIVGECH-PORTFOLIO",
    demo: "https://ngorn-sivgech-portfolio.netlify.app",
    featured: false,
    problem:
      "I needed a professional online platform to showcase my technical skills, projects, and development progress when applying for internship opportunities.",
    solution:
      "Developed a responsive portfolio website with dedicated sections for personal information, skills, projects, education, and contact details.",
    features: [
      "Responsive design for desktop and mobile",
      "Dark and light themes",
      "Project showcase with detailed project information",
      "Skills and education sections",
      "Contact form",
      "Mobile-friendly navigation",
    ],
  },
];
