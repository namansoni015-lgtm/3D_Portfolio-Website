export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education & Journey", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export const SKILLS = [
  "C",
  "C++",
  "Python",
  "JavaScript",
  "PHP",
  "HTML5 & CSS3",
  "Responsive Website Design",
  "MySQL",
  "Git & GitHub",
  "OpenCV",
  "MediaPipe",
  "Full-Stack Web Development",
] as const;

export const PROJECTS = [
  {
    id: "medicare-clinic",
    title: "MediCare Clinic Website",
    description:
      "A full-stack healthcare web platform featuring dedicated Patient, Doctor, and Admin panels with structured doctor listings and end-to-end appointment management backed by MySQL.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    gradient: "from-cyan-500/20 via-blue-500/10 to-violet-600/20",
    glow: "shadow-[0_0_40px_rgba(34,211,238,0.25)]",
    liveUrl: "https://github.com/namansoni015-lgtm/medicare_Clinic",
    githubUrl: "https://github.com/namansoni015-lgtm/medicare_Clinic",
  },
  {
    id: "ai-air-mouse",
    title: "AI Air Mouse",
    description:
      "Built a Python-based touchless interface enabling real-time hand-gesture-controlled mouse cursor interaction using computer vision tracking.",
    tags: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
    gradient: "from-violet-500/20 via-fuchsia-500/10 to-pink-600/20",
    glow: "shadow-[0_0_40px_rgba(168,85,247,0.25)]",
    liveUrl: "https://github.com/namansoni015-lgtm/AI-AIR-MOUSE",
    githubUrl: "https://github.com/namansoni015-lgtm/AI-AIR-MOUSE",
  },
  {
    id: "school-college-website",
    title: "School / College Website",
    description:
      "Created a dynamic educational institution website integrating responsive frontend interfaces with PHP backend functionality and structured MySQL database management.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    gradient: "from-emerald-500/20 via-teal-500/10 to-cyan-600/20",
    glow: "shadow-[0_0_40px_rgba(52,211,153,0.25)]",
    liveUrl: "https://github.com/namansoni015-lgtm/SCHOOL-COLLAGE-WEBSITE",
    githubUrl: "https://github.com/namansoni015-lgtm/SCHOOL-COLLAGE-WEBSITE",
  },
  {
    id: "gym-frontend-website",
    title: "Gym Frontend Website",
    description:
      "Designed and built a modern, gym-themed responsive user interface using core frontend web technologies with optimized cross-device layout and aesthetics.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    gradient: "from-amber-500/20 via-orange-500/10 to-rose-600/20",
    glow: "shadow-[0_0_40px_rgba(251,146,60,0.25)]",
    liveUrl: "https://github.com/namansoni015-lgtm/GYM-Frontend-Website",
    githubUrl: "https://github.com/namansoni015-lgtm/GYM-Frontend-Website",
  },
] as const;

export const EXPERIENCE = [
  {
    year: "2026 — 2030",
    role: "B.Tech — Computer Science Engineering",
    company: "Sagar Institute of Research and Technology (SIRT), Bhopal",
    description:
      "Undergraduate student in Computer Science Engineering, building strong foundations in software development, data structures, algorithms, and practical web applications.",
    category: "Education",
  },
  {
    year: "2024 — 2025",
    role: "Certificate in Python Programming (Grade A+)",
    company: "Siddharth Computers",
    description:
      "Completed 3-month certified training in Python with Grade A+; covered object-oriented programming, data handling, and hands-on project implementations.",
    category: "Certification",
  },
  {
    year: "2024",
    role: "Certificate in PHP (Grade A)",
    company: "Siddharth Computers",
    description:
      "Completed 3-month certified course in PHP backend development with Grade A; mastered server-side scripting, authentication logic, and MySQL database integration.",
    category: "Certification",
  },
  {
    year: "2024",
    role: "Certificate in HTML (Grade A+)",
    company: "Siddharth Computers",
    description:
      "Completed 2-month certified course with Grade A+; mastered semantic markup, clean page hierarchy, and modern responsive website design.",
    category: "Certification",
  },
  {
    year: "2023",
    role: "Certificate in C / C++ (Grade A+)",
    company: "Siddharth Computers",
    description:
      "Completed 2-month certified course with Grade A+; built foundational core programming capabilities, pointers, memory management, and structured algorithm design.",
    category: "Certification",
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: "Certificate in Python Programming",
    grade: "Grade A+",
    issuer: "Siddharth Computers",
    duration: "Dec 2024 – Feb 2025",
  },
  {
    title: "Certificate in PHP",
    grade: "Grade A",
    issuer: "Siddharth Computers",
    duration: "May 2024 – Jul 2024",
  },
  {
    title: "Certificate in HTML",
    grade: "Grade A+",
    issuer: "Siddharth Computers",
    duration: "Mar 2024 – Apr 2024",
  },
  {
    title: "Certificate in C / C++",
    grade: "Grade A+",
    issuer: "Siddharth Computers",
    duration: "Jan 2023 – Feb 2023",
  },
] as const;

export const LANGUAGES = ["English", "Hindi"] as const;
