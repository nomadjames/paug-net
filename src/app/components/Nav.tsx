"use client";

import { useState } from "react";
import Link from "next/link";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav" aria-label="Main" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}} onKeyDown={e=>{if(open && e.key==="Escape"){setOpen(false);e.currentTarget.querySelector("button")?.focus()}}}>
      <div className="nav-inner">
        <Link href="/" className="nav-logo">
          PAUG_
        </Link>
        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation" aria-expanded={open} aria-controls="nav-links"
        >
          {open ? "X" : "///"}
        </button>
        <ul id="nav-links" className={`nav-links ${open ? "open" : ""}`}>
          <li>
            <Link href="/events" onClick={() => setOpen(false)}>
              Events
            </Link>
          </li>
          <li>
            <Link href="/blog" onClick={() => setOpen(false)}>
              Blog
            </Link>
          </li>
          <li>
            <Link href="/about" onClick={() => setOpen(false)}>
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" onClick={() => setOpen(false)}>
              Join
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
