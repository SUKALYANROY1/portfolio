"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  ["/#about", "About"],
  ["/#services", "Services"],
  ["/#experience", "Experience"],
  ["/#work", "Projects"],
];

// Inline links on wide screens; on phones, a menu button opens the same links
// in a panel below the header.
export default function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="main-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
      <nav id="main-nav" aria-label="Main navigation" data-open={open}>
        {links.map(([href, label]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
        ))}
        <Link className="nav-contact" href="/#contact" onClick={() => setOpen(false)}>
          Contact <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </nav>
    </>
  );
}
