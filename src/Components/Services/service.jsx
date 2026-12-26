"use client";

import React, { useMemo, useState } from "react";
import { services } from "../../Data/ServiceData";
import ServiceCard from "../Card/ServiceCard";
import AnimateOnScroll from "../Hooks/AnimateOnScroll";

const SERVICE_TABS = [
  {
    id: "customers",
    label: "Get More Customers",
    match: (item) => {
      const text = `${item.title ?? ""} ${item.link ?? ""}`.toLowerCase();
      return (
        text.includes("marketing") ||
        text.includes("seo") ||
        text.includes("ppc") ||
        text.includes("social") ||
        text.includes("content") ||
        text.includes("lead") ||
        text.includes("email") ||
        text.includes("cro") ||
        text.includes("aeo") ||
        text.includes("geo")
      );
    },
  },
  {
    id: "digital",
    label: "Build Digital Experiences",
    match: (item) => {
      const text = `${item.title ?? ""} ${item.link ?? ""}`.toLowerCase();
      return (
        text.includes("web") ||
        text.includes("app") ||
        text.includes("ecommerce") ||
        text.includes("e-commerce") ||
        text.includes("landing") ||
        text.includes("design") ||
        text.includes("brand")
      );
    },
  },
  {
    id: "automate",
    label: "Automate & Scale",
    match: (item) => {
      const text = `${item.title ?? ""} ${item.link ?? ""}`.toLowerCase();
      if (text.includes("email")) return false;
      return (
        text.includes("ai") ||
        text.includes("artificial") ||
        text.includes("automation") ||
        text.includes("agent") ||
        text.includes("workflow")
      );
    },
  },
];

function ServiceSection() {
  const [activeTab, setActiveTab] = useState(SERVICE_TABS[0].id);

  const filteredServices = useMemo(() => {
    const tab = SERVICE_TABS.find((t) => t.id === activeTab) || SERVICE_TABS[0];
    const matched = services.filter(tab.match);
    return matched.length ? matched : services;
  }, [activeTab]);

  return (
    <>
      <div className="section">
        <div className="hero-container">
          <div className="d-flex flex-column justify-content-center text-center gspace-5">
            <div className="d-flex flex-column justify-content-center text-center gspace-2">
              <AnimateOnScroll animation="fadeInDown" speed="normal">
                <div className="sub-heading align-self-center">
                  <i className="fa-regular fa-circle-dot"></i>
                  <span>Our Core Services</span>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fadeInDown" speed="normal">
                <h2 className="title-heading heading-container heading-container-medium">
                  Digital Marketing Built to Drive Real Growth.
                </h2>
              </AnimateOnScroll>

              {/* 3 Category Pill Buttons */}
              <div
                className="dm-service-filter-pills"
                role="tablist"
                aria-label="Service Categories"
              >
                {SERVICE_TABS.map((tab) => {
                  const isActive = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`dm-filter-pill ${isActive ? "active" : ""}`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="card-service-wrapper">
              <div className="row row-cols-lg-3 row-cols-md-2 row-cols-1 grid-spacer-2 justify-content-center">
                {filteredServices.map((item) => (
                  <div className="col" key={item.id}>
                    <ServiceCard
                      icon={item.icon}
                      title={item.title}
                      content={item.content}
                      speed={item.speed}
                      link={item.link}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="service-link-footer">
              <p>
                Need a custom solution? Let&apos;s build a digital strategy around your business goals.
                <a href="./contact"> Get a Free Strategy Call</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ServiceSection;