import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="section-container flex flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm text-white/50">
          © {new Date().getFullYear()} {SITE.name} • SIRT Bhopal
        </p>
        <p className="text-xs text-white/40">
          Computer Science Engineering Student • Web & Python Developer
        </p>
      </div>
    </footer>
  );
}
