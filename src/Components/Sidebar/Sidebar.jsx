"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const MOBILE_SERVICE_CATEGORIES = [
  {
    id: "customers",
    title: "01. Get More Customers",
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
    href: "/services/automate-and-scale",
    items: [
      { label: "AI Automation", href: "/artificial-intelligence" },
      { label: "AI Agent Development", href: "/ai-agent-development" },
      { label: "Business Workflow Automation", href: "/workflow-automation" },
    ],
  },
];

function Sidebar() {
  const overlayRef = useRef(null);
  const sidebarRef = useRef(null);
  const [openCat, setOpenCat] = useState("customers");

  useEffect(() => {
    const menuBtn = document.querySelector(".nav-btn");
    const closeBtn = sidebarRef.current?.querySelector(".close-btn");
    const overlay = overlayRef.current;
    const sidebar = sidebarRef.current;

    function openSidebar() {
      overlay?.classList.add("active");
      setTimeout(() => {
        sidebar?.classList.add("active");
      }, 200);
    }

    function closeSidebar() {
      sidebar?.classList.remove("active");
      setTimeout(() => {
        overlay?.classList.remove("active");
      }, 200);
    }

    menuBtn?.addEventListener("click", openSidebar);
    closeBtn?.addEventListener("click", closeSidebar);
    overlay?.addEventListener("click", closeSidebar);

    const links = sidebarRef.current?.querySelectorAll("a[href]") || [];
    links.forEach((link) => {
      if (link.getAttribute("href") !== "#") {
        link.addEventListener("click", closeSidebar);
      }
    });

    return () => {
      menuBtn?.removeEventListener("click", openSidebar);
      closeBtn?.removeEventListener("click", closeSidebar);
      overlay?.removeEventListener("click", closeSidebar);
      links.forEach((link) => {
        if (link.getAttribute("href") !== "#") {
          link.removeEventListener("click", closeSidebar);
        }
      });
    };
  }, []);

  useEffect(() => {
    const dropdownBtns = sidebarRef.current?.querySelectorAll(".sidebar-dropdown-btn");

    function handleDropdownClick(e) {
      const btn = e.currentTarget;
      const dropdownMenu = btn.parentElement?.nextElementSibling;
      if (!dropdownMenu) return;

      const isOpen = dropdownMenu.classList.contains("active");

      sidebarRef.current
        ?.querySelectorAll(".sidebar-dropdown-menu")
        .forEach((menu) => {
          menu.classList.remove("active");
        });

      if (!isOpen) dropdownMenu.classList.add("active");
    }

    dropdownBtns?.forEach((btn) => {
      btn.addEventListener("click", handleDropdownClick);
    });

    return () => {
      dropdownBtns?.forEach((btn) => {
        btn.removeEventListener("click", handleDropdownClick);
      });
    };
  }, []);

  return (
    <div>
      <div ref={overlayRef} className="sidebar-overlay"></div>
      <div ref={sidebarRef} className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <img
              src="/assets/images/dark metrix logo white.png"
              className="site-logo img-fluid logo"
              alt="Logo"
            />
          </div>
          <button type="button" className="close-btn" aria-label="Close menu">
            <span>X</span>
          </button>
        </div>

        <ul className="menu">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>

          <li className="sidebar-dropdown">
            <div className="dropdown-header">
              <a href="#" onClick={(e) => e.preventDefault()}>
                Services
              </a>
              <button
                type="button"
                className="sidebar-dropdown-btn"
                aria-label="Toggle Services"
              >
                <i className="fa-solid fa-angle-down"></i>
              </button>
            </div>

            <ul className="sidebar-dropdown-menu">
              <li className="dm-sidebar-accordion-wrap">
                <div className="dm-sidebar-services">
                  {MOBILE_SERVICE_CATEGORIES.map((cat) => {
                    const isOpen = openCat === cat.id;
                    return (
                      <div key={cat.id} className="dm-sidebar-cat">
                        <button
                          type="button"
                          className="dm-sidebar-cat-btn"
                          aria-expanded={isOpen}
                          onClick={() => setOpenCat(isOpen ? "" : cat.id)}
                        >
                          <span>{cat.title}</span>
                          <i
                            className={`fa-solid ${
                              isOpen ? "fa-chevron-up" : "fa-chevron-down"
                            }`}
                          ></i>
                        </button>

                        {isOpen && (
                          <ul className="dm-sidebar-sublist">
                            <li>
                              <Link href={cat.href} className="dm-sidebar-overview">
                                View All &rarr;
                              </Link>
                            </li>
                            {cat.items.map((item) => (
                              <li key={item.href}>
                                <Link href={item.href} className="dm-sidebar-link">
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </li>
            </ul>
          </li>

          <li>
            <Link href="/blog">Blog</Link>
          </li>

          <li className="below-dropdown">
            <Link href="/contact">Contact Us</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;