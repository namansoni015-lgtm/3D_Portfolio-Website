"use client";

import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { SITE } from "@/lib/site";

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/namansoni015-lgtm",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/naman-soni-9b1784410",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/namansoni3733?igsh=bnF2dXJtM21nb3V3",
    icon: Instagram,
  },
  {
    label: "Email",
    href: `mailto:${SITE.email}`,
    icon: Mail,
  },
] as const;
