import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* "01  WHY PACHAMUTHU ———" label above a section heading */
export function Eyebrow({ number, children, dark = false }) {
  return (
    <p className={`eyebrow ${dark ? "text-white" : "text-ink"}`}>
      {number && <span className={dark ? "text-gold" : "text-gold-deep"}>{number}</span>}
      <span>{children}</span>
      <span aria-hidden="true" className={`h-px max-w-60 flex-1 ${dark ? "bg-white/25" : "bg-ink/15"}`} />
    </p>
  );
}

const pillStyles = {
  // white page: dark blue outline, gold badge
  outline: ["border-navy text-navy hover:bg-navy hover:text-white", "bg-gold text-navy-deep"],
  // gold fill, dark blue badge
  gold: ["border-gold bg-gold text-navy-deep hover:bg-[#ebb94a]", "bg-navy text-white"],
  // dark section: white fill, gold badge
  light: ["border-white bg-white text-navy hover:bg-mist", "bg-gold text-navy-deep"],
  // over a photo: white outline, white badge
  ghost: ["border-white/90 text-white hover:bg-white/10", "bg-white text-navy"],
  // dark blue fill, gold badge
  navy: ["border-navy bg-navy text-white hover:bg-navy-soft", "bg-gold text-navy-deep"],
};

/* Pill link with a round arrow badge. Hash links on the homepage use <a>
   so the browser fires `hashchange` (the college tabs listen for it). */
export function PillLink({ href, variant = "outline", children, className = "", ...props }) {
  const [pill, badge] = pillStyles[variant];
  const content = (
    <>
      {children}
      <span className={`btn-pill-arrow ${badge}`}>
        <ArrowRight aria-hidden="true" className="size-4" />
      </span>
    </>
  );
  const cls = `group btn-pill ${pill} ${className}`;
  return /^(\/#|#|tel:|mailto:|https?:)/.test(href) ? (
    <a href={href} className={cls} {...props}>
      {content}
    </a>
  ) : (
    <Link href={href} className={cls} {...props}>
      {content}
    </Link>
  );
}
