"use client";

import { SITE } from "@/lib/site";
import { SOCIAL_LINKS } from "@/lib/social-links";
import { SectionHeading } from "@/components/shared/section-heading";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

function FloatingLabelInput({
  id,
  label,
  type = "text",
  value,
  onChange,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const focused = value.length > 0;

  return (
    <div className="relative">
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="peer pt-6 pb-2"
        placeholder=" "
      />
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 transition-all duration-200 ${
          focused
            ? "top-2 text-xs text-cyan-400"
            : "top-1/2 -translate-y-1/2 text-sm text-white/40 peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-cyan-400"
        }`}
      >
        {label}
      </label>
    </div>
  );
}

function FloatingLabelTextarea({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const focused = value.length > 0;

  return (
    <div className="relative">
      <Textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="peer min-h-[140px] pt-8"
        placeholder=" "
      />
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 transition-all duration-200 ${
          focused
            ? "top-3 text-xs text-cyan-400"
            : "top-6 text-sm text-white/40 peer-focus:top-3 peer-focus:text-xs peer-focus:text-cyan-400"
        }`}
      >
        {label}
      </label>
    </div>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding relative pb-32">
      <div className="section-container">
        <SectionHeading
          label="Contact"
          title="Get In Touch"
          description="Open for software engineering opportunities, internships, and collaborative development."
        />

        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-5">
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-2xl font-semibold leading-snug text-white md:text-3xl">
              Let&apos;s connect and{" "}
              <span className="gradient-text">collaborate</span>.
            </p>
            <p className="mt-4 text-white/60">
              Feel free to reach out directly via email, phone, or connect on LinkedIn and GitHub.
            </p>

            <div className="mt-6 space-y-3.5">
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-cyan-300"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-cyan-400">
                  <Mail size={16} />
                </div>
                <span>{SITE.email}</span>
              </a>

              <a
                href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-cyan-300"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-cyan-400">
                  <Phone size={16} />
                </div>
                <span>{SITE.phone}</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-white/70">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-cyan-400">
                  <MapPin size={16} />
                </div>
                <span>{SITE.location}</span>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/50 transition-all hover:border-cyan-400/30 hover:text-cyan-400"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="glass-strong neon-glow lg:col-span-3 rounded-3xl p-8 md:p-10"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-5">
              <FloatingLabelInput
                id="name"
                label="Your Name"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
              />
              <FloatingLabelInput
                id="email"
                label="Your Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
              />
              <FloatingLabelTextarea
                id="message"
                label="Your Message"
                value={form.message}
                onChange={(v) => setForm({ ...form, message: v })}
              />
            </div>

            <div className="mt-6">
              <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                <Send size={16} />
                {submitted ? "Opening email client..." : "Send Message"}
              </MagneticButton>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
