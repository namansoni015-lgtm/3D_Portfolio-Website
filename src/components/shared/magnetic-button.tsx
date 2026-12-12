"use client";

import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/use-magnetic";
import Link from "next/link";
import { useRef } from "react";

function isInternalHashLink(href: string) {
  return href.startsWith("#");
}

function isStaticAssetLink(href: string) {
  return /\.(pdf|zip|doc|docx)(\?.*)?$/i.test(href);
}

function shouldUseNativeAnchor(href: string) {
  return (
    isStaticAssetLink(href) ||
    href.startsWith("http") ||
    href.startsWith("mailto:")
  );
}

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "outline" | "glass";
  type?: "button" | "submit";
  download?: string | boolean;
  target?: string;
  rel?: string;
}

const variantStyles = {
  primary:
    "bg-gradient-to-r from-cyan-500/90 to-violet-600/90 text-white shadow-[0_0_30px_rgba(34,211,238,0.25)] hover:shadow-[0_0_40px_rgba(168,85,247,0.35)]",
  outline:
    "border border-white/15 bg-white/5 text-white backdrop-blur-md hover:border-cyan-400/40 hover:bg-white/10",
  glass: "glass text-white hover:bg-white/10 border border-white/10",
};

export function MagneticButton({
  href,
  onClick,
  children,
  className,
  variant = "primary",
  type = "button",
  download,
  target,
  rel,
}: MagneticButtonProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { handleMouseMove, handleMouseLeave } = useMagnetic(0.3);

  const baseClass = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300",
    variantStyles[variant],
    className
  );

  const onMove = (e: React.MouseEvent) => {
    const el = href ? linkRef.current : buttonRef.current;
    if (!el) return handleMouseMove(e);
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  };

  const onLeave = () => {
    const el = href ? linkRef.current : buttonRef.current;
    if (el) el.style.transform = "translate(0px, 0px)";
    handleMouseLeave();
  };

  if (href) {
    if (isInternalHashLink(href) || !shouldUseNativeAnchor(href)) {
      return (
        <Link
          href={href}
          ref={linkRef}
          className={baseClass}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        ref={linkRef}
        className={baseClass}
        download={download}
        target={target}
        rel={rel}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      ref={buttonRef}
      className={baseClass}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </button>
  );
}
