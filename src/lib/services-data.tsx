"use client";

import {
  Brain,
  Code2,
  Database,
  GitBranch,
  Layout,
  Terminal,
} from "lucide-react";

export const SERVICES = [
  {
    icon: Code2,
    title: "Full-Stack Web Development",
    description:
      "Building end-to-end web applications with PHP, MySQL, JavaScript, HTML, and CSS, complete with admin panels, auth, and database workflows.",
  },
  {
    icon: Brain,
    title: "Python & Computer Vision",
    description:
      "Developing Python-based applications, automation tools, and touchless gesture-controlled interfaces using OpenCV and MediaPipe.",
  },
  {
    icon: Database,
    title: "Database Management (MySQL)",
    description:
      "Designing structured relational database schemas, appointment management systems, institutional record keeping, and efficient SQL queries.",
  },
  {
    icon: Layout,
    title: "Responsive Website Design",
    description:
      "Crafting clean, responsive user interfaces that adapt seamlessly across mobile, tablet, and desktop screens with modern styling.",
  },
  {
    icon: Terminal,
    title: "Core Software Programming (C/C++)",
    description:
      "Writing efficient procedural and object-oriented software, focusing on logic building, data structures, and algorithmic foundations.",
  },
  {
    icon: GitBranch,
    title: "Version Control & Open Source",
    description:
      "Maintaining clean repositories on GitHub, tracking project milestones, managing code versions, and documenting project architectures.",
  },
] as const;
