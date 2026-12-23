"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeSwitcher from "../Theme/themeswitch";
import { useNav } from "../Context/NavContext";

const SERVICE_CATEGORIES = [
  {
    id: "customers",
    title: "01. Get More Customers",
    count: "9 services",
    href: "/services/get-more-customers",
    items: [
      { label: "Performance Marketing", href: "/performance-marketing" },
      { label: "PPC Management", href: "/ppc-advertising" },
      { label: "Lead Generation", href: "/lead-generation" },
      { label: "Search Engine Optimization (SEO)", href: "/seo" },
      { label: "Answer Engine Optimization (AEO) & GEO", href: "/aeo-geo" },
      { label: "Content Marketing", href: "/content-marketing" },
      { label: "Social Media Marketing", href: "/single_services" },
      { label: "Email Marketing", href: "/email-marketing" },
      { label: "Conversion Rate Optimization (CRO)", href: "/cro" },
    ],
  },
  {
    id: "digital",
    title: "02. Build Digital Experiences",
    count: "5 services",
    href: "/services/build-digital-experiences",
    items: [
      { label: "Website Development", href: "/web-app-development" },
      { label: "E-commerce Development", href: "/ecommerce-development" },
      { label: "Web Application Development", href: "/web-application-development" },
      { label: "Mobile App Development", href: "/mobile-app-development" },
      { label: "Landing Page Development", href: "/landing-page-development" },
    ],
  },
  {
    id: "automate",
    title: "03. Automate & Scale",
    count: "3 services",
    href: "/services/automate-and-scale",
    items: [
      { label: "AI Automation", href: "/artificial-intelligence" },
      { label: "AI Agent Development", href: "/ai-agent-development" },
      { label: "Business Workflow Automation", href: "/workflow-automation" },
    ],
  },
];

const ALL_SERVICE_PATHS = [
  "/service",
  ...SERVICE_CATEGORIES.flatMap((cat) => [cat.href, ...cat.items.map((i) => i.href)]),
];

function Navbar() {
  const { isDropdownActive } = useNav();
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCat, setActiveCat] = useState(SERVICE_CATEGORIES[0].id);

  const megaWrapRef = useRef(null);
  const closeTimerRef = useRef(null);

  const currentCategory =
    SERVICE_CATEGORIES.find((c) => c.id === activeCat) || SERVICE_CATEGORIES[0];

  const openMega = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 180);
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (megaWrapRef.current && !megaWrapRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setMegaOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {
    setMegaOpen(false);
  }, [pathname]);

  const isActive = (path, end = false) => {
    if (end) return pathname === path;
    return pathname === path || (path !== "/" && pathname?.startsWith(path + "/"));
  };

  const navClass = (path, base = "nav-link", end = false) =>
    `${base}${isActive(path, end) ? " active" : ""}`;

  return (
    <div className="navbar-wrapper">
      <nav className="navbar navbar-expand-lg">
        <div className="navbar-container" style={{ position: "relative" }}>
          <div className="logo-container">
            <Link className="navbar-brand" href="/">
              <img
                src="/assets/images/darkmetrix_logo1.png"
                className="site-logo img-fluid"
                alt="Logo"
                style={{ width: "115px", maxWidth: "100%", height: "auto" }}
              />
            </Link>
          </div>

          <button
            className="navbar-toggler nav-btn"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <i className="fa-solid fa-bars"></i>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <Link href="/" className={navClass("/", "nav-link", true)}>
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link href="/about" className={navClass("/about")}>
                  About
                </Link>
              </li>

              {/* Services Mega Dropdown */}
              <li
                ref={megaWrapRef}
                className="nav-item position-static"
                onMouseEnter={openMega}
                onMouseLeave={scheduleCloseMega}
              >
                <button
                  type="button"
                  onClick={() => {
                    openMega();
                    setMegaOpen((prev) => !prev);
                  }}
                  className={`nav-link dropdown-toggle bg-transparent border-0 ${
                    isDropdownActive(ALL_SERVICE_PATHS) || megaOpen ? "active" : ""
                  }`}
                >
                  Services <i className="fa-solid fa-angle-down accent-color"></i>
                </button>

                {megaOpen && (
                  <div
                    className="dm-mega-menu"
                    onMouseEnter={openMega}
                    onMouseLeave={scheduleCloseMega}
                  >
                    {/* Left Panel: 3 Categories */}
                    <div className="dm-mega-sidebar">
                      {SERVICE_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onMouseEnter={() => setActiveCat(cat.id)}
                          onClick={() => setActiveCat(cat.id)}
                          className={`dm-mega-tab ${activeCat === cat.id ? "active" : ""}`}
                        >
                          <div>
                            <div className="dm-mega-tab-title">{cat.title}</div>
                            <div className="dm-mega-tab-count">{cat.count}</div>
                          </div>
                          <i className="fa-solid fa-chevron-right"></i>
                        </button>
                      ))}
                    </div>

                    {/* Right Panel: Clickable Service Pages */}
                    <div className="dm-mega-content">
                      <Link
                        href={currentCategory.href}
                        className="dm-mega-heading"
                        onClick={() => setMegaOpen(false)}
                      >
                        {currentCategory.title} &rarr;
                      </Link>
                      <div className="dm-mega-grid">
                        {currentCategory.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="dm-mega-link"
                            onClick={() => setMegaOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </li>

              <li className="nav-item">
                <Link href="/blog" className={navClass("/blog")}>
                  Blog
                </Link>
              </li>

              <li className="nav-item">
                <Link href="/contact" className={navClass("/contact")}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Navbar Action */}
          <div className="navbar-action-container">
            <div className="navbar-action-button">
              <ThemeSwitcher />
            </div>
            <div className="navbar-icon-wrapper">
              <div className="icon-circle">
                <i className="fa-solid fa-phone-volume"></i>
              </div>
              <h6>+91 9920726697</h6>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;