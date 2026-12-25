"use client";

import React from "react";
import Link from "next/link";

const AiAutomationSection = () => {
    return (
        <div className="section pb-0">
            <div className="hero-container">
                <div className="d-flex flex-column gspace-5">
                    {/* Main Banner / Intro */}
                    <div className="image-container">
                        <img
                            src="/assets/images/dummy-img-600x400.jpg"
                            alt="AI Automation Services"
                            className="single-service-img"
                        />
                        <div className="single-service-title-layout">
                            <div>
                                <div className="single-service-spacer"></div>
                                <div className="single-service-title-wrapper">
                                    <div className="single-service-title">
                                        <div className="sub-heading animate-box animated slow animate__animated" data-animate="animate__fadeInRight">
                                            <i className="fa-regular fa-circle-dot"></i>
                                            <span>Our Expertise</span>
                                        </div>
                                        <h3 className="title-heading animate-box animated slow animate__animated" data-animate="animate__fadeInRight">
                                            Automate &amp; Scale with AI Automation
                                        </h3>
                                        <p>
                                            Eliminate repetitive manual tasks, connect your business tools, and scale operations 24/7 with intelligent AI automation systems tailored for growth.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="single-service-spacer"></div>
                        </div>
                    </div>

                    {/* Two Column Content + Sidebar (Same as other service pages) */}
                    <div className="row row-cols-xl-2 row-cols-1 grid-spacer-5">
                        <div className="col col-xl-8">
                            <div className="d-flex flex-column gspace-2">
                                <h4>Overview</h4>
                                <p>
                                    At Dark Metrix, we build practical AI Automation systems that save hours of manual work every week and help your team focus on high-value growth. From automated lead capture and instant follow-ups to custom AI agents, CRM integrations, and end-to-end business workflows, we design reliable solutions that connect seamlessly with the tools you already use.
                                </p>

                                <div className="row row-cols-md-2 row-cols-1 grid-spacer-2 grid-spacer-md-3">
                                    <div className="col">
                                        <div className="image-container">
                                            <img
                                                src="/assets/images/dummy-img-600x400.jpg"
                                                alt="AI Workflow Automation"
                                                className="img-fluid"
                                            />
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="image-container">
                                            <img
                                                src="/assets/images/dummy-img-600x400.jpg"
                                                alt="Custom AI Agents"
                                                className="img-fluid"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="card service-included">
                                    <h4>What&apos;s Included</h4>
                                    <div className="underline-accent-short"></div>
                                    <p>
                                        Everything you need to automate repetitive operations, respond faster to leads, and run smarter workflows across your business.
                                    </p>
                                    <div className="row row-cols-md-2 row-cols-1 grid-spacer-2">
                                        <div className="col">
                                            <ul className="check-list">
                                                <li>AI Lead Qualification &amp; Follow-Ups</li>
                                                <li>Custom AI Agents &amp; Chatbots</li>
                                                <li>CRM &amp; Tool Workflow Automation</li>
                                                <li>Automated Customer Onboarding</li>
                                            </ul>
                                        </div>
                                        <div className="col">
                                            <ul className="check-list">
                                                <li>WhatsApp &amp; Email Automation</li>
                                                <li>Content &amp; Marketing Automation</li>
                                                <li>Automated Reporting &amp; Alerts</li>
                                                <li>Ongoing Support &amp; Optimization</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <h4>Why Choose Dark Metrix for AI Automation?</h4>
                                <p>
                                    We focus on practical automations that fit right into how your team already works, helping you save time, cut manual errors, and scale faster.
                                </p>
                                <div className="row row-cols-2">
                                    <div className="col">
                                        <div className="d-flex flex-column gspace-2">
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Built Around Your Workflow</h5>
                                                    <p>Custom-designed around your exact business process—no bloated templates.</p>
                                                </div>
                                            </div>
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Seamless Integrations</h5>
                                                    <p>Connects smoothly with your CRM, forms, WhatsApp, email, and dashboards.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="d-flex flex-column gspace-2">
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Measurable Time Savings</h5>
                                                    <p>Speed up response times and handle higher lead volumes with less manual work.</p>
                                                </div>
                                            </div>
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Ongoing Optimization</h5>
                                                    <p>We monitor, refine, and scale your automations as your business grows.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="col col-xl-4">
                            <div className="d-flex flex-column flex-md-row flex-xl-column justify-content-between gspace-5">
                                <div className="card service-recent">
                                    <h4>Our Services</h4>
                                    <div className="underline-accent-short"></div>
                                    <ul className="single-service-list">
                                        <li><Link href="/performance-marketing">Performance Marketing</Link></li>
                                        <li><Link href="/seo">Search Engine Optimization</Link></li>
                                        <li><Link href="/ppc-advertising">PPC Advertising</Link></li>
                                        <li><Link href="/single_services">Social Media Marketing</Link></li>
                                        <li><Link href="/content-marketing">Content Marketing</Link></li>
                                        <li><Link href="/website-development">Website Development</Link></li>
                                        <li><Link href="/ai-automation">AI Automation</Link></li>
                                    </ul>
                                </div>
                                <div className="cta-service-banner">
                                    <div className="spacer"></div>
                                    <h3 className="title-heading">Ready to Automate Your Business Growth?</h3>
                                    <p>
                                        Book a free automation audit with Dark Metrix and discover which repetitive tasks you can put on autopilot.
                                    </p>
                                    <div className="link-wrapper">
                                        <Link href="/contact">Get a Free AI Audit</Link>
                                        <i className="fa-solid fa-circle-arrow-right"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AiAutomationSection;