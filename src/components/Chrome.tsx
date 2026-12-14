"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { camp, instagramHref, nav, site, whatsappHref } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("menu-open", open);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <>
      {pathname !== camp.href && (
        <Link href={camp.applyHref} className="camp-bar">
          <span className="camp-bar-dot" aria-hidden="true" />
          <span className="camp-bar-text">
            <b>{camp.name}</b>
            <span className="camp-bar-meta"> · Starts {camp.startLabel} · {camp.price}</span>
          </span>
          <span className="camp-bar-cta">Apply now →</span>
        </Link>
      )}
      <div className={`mobile-menu ${open ? "open" : ""}`} id="mobile-nav">
        <div className="wrap mobile-menu-inner">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : ""}>
              {item.label}
            </Link>
          ))}
          <div className="mobile-menu-cta">
            <Link href={camp.applyHref} className="btn btn-solid">
              Join the 90-Day Camp
            </Link>
            <Link href="/quiz" className="btn">
              Find My Program
            </Link>
            <a className="btn" href={whatsappHref()} target="_blank" rel="noreferrer">
              Talk to Coach Omar
            </a>
          </div>
        </div>
      </div>
      <header className={`nav ${open ? "is-open" : ""}`}>
        <div className="wrap nav-inner">
          <Link href="/" className="brand" aria-label="Superhuman home">
            <strong>SUPERHUMAN</strong>
            <span>BUILT FOR WAR</span>
          </Link>
          <nav className="nav-links" aria-label="Main">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : ""}>
                {item.label}
              </Link>
            ))}
            <Link href={camp.applyHref} className="btn btn-solid">
              Join the Camp
            </Link>
          </nav>
          <button
            className={`menu-btn ${open ? "is-open" : ""}`}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="hamburger" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <div className="brand">
            <strong>SUPERHUMAN</strong>
            <span>BUILT FOR WAR</span>
          </div>
          <p style={{ marginTop: "1rem" }}>
            Building stronger, faster, fitter, and more capable humans through structured performance training.
          </p>
          <small>© {site.year} Superhuman Program. All rights reserved.</small>
          <small>
            <a href="https://www.instagram.com/codai_eg/" target="_blank" rel="noreferrer">
              Developed by CODAI
            </a>
          </small>
        </div>
        <div>
          <h3 className="silver">Explore</h3>
          <p>
            <Link href={camp.href}>90-Day Lock-in Camp</Link>
            <br />
            <Link href="/programs">Programs</Link>
            <br />
            <Link href="/about">About Omar</Link>
            <br />
            <Link href="/quiz">Find Your Program</Link>
            <br />
            <Link href="/start">Apply</Link>
            <br />
            <Link href="/pricing">Pricing</Link>
            <br />
            <Link href="/payment">Payment</Link>
          </p>
        </div>
        <div>
          <h3 className="silver">Support</h3>
          <p>
            <Link href="/faq">FAQ</Link>
            <br />
            <Link href="/contact">Contact</Link>
            <br />
            <Link href="/terms">Terms</Link>
            <br />
            <Link href="/privacy">Privacy</Link>
            <br />
            <Link href="/disclaimer">Disclaimer</Link>
          </p>
          <p>
            <a href={instagramHref(site.instagramPersonal)} target="_blank" rel="noreferrer">
              Instagram @{site.instagramPersonal}
            </a>
            <br />
            <a href={instagramHref(site.instagramBrand)} target="_blank" rel="noreferrer">
              Brand @{site.instagramBrand}
            </a>
            <br />
            <a href={whatsappHref()} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Floating() {
  return (
    <div className="float" aria-label="Quick actions">
      <a href={whatsappHref()} target="_blank" rel="noreferrer" title="WhatsApp">
        WA
      </a>
      <a href={instagramHref(site.instagramPersonal)} target="_blank" rel="noreferrer" title="Instagram">
        IG
      </a>
      <Link href={camp.applyHref} title="Apply for the 90-Day Lock-in Camp">
        GO
      </Link>
    </div>
  );
}

export function CookieNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem("sh-cookie")) setShow(true);
  }, []);

  if (!show) return null;

  return (
    <div className="cookie">
      <p>Essential cookies only — used to run forms and remember this choice.</p>
      <button
        className="btn"
        type="button"
        onClick={() => {
          window.localStorage.setItem("sh-cookie", "1");
          setShow(false);
        }}
      >
        Continue
      </button>
    </div>
  );
}

export function Ticker() {
  const lines = ["Built for performance", "Built for discipline", "Built for life", "Built for war"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setI((n) => (n + 1) % lines.length), 2400);
    return () => window.clearInterval(t);
  }, [lines.length]);
  return <div className="ticker">{lines[i]}</div>;
}
