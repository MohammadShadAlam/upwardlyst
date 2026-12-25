import React from "react";
import { services } from "../../Data/ServiceData";
import AnimateOnScroll from "../Hooks/AnimateOnScroll";

const LandingPageDevelopmentSection = () => {
    return (
        <div className="section pb-0">
            <div className="hero-container">
                <div className="d-flex flex-column gspace-5">
                    <div className="image-container">
                        <img
                            src="/assets/images/dummy-img-600x400.jpg"
                            alt="Landing Page Development Service"
                            className="single-service-img"
                        />
                        <div className="single-service-title-layout">
                            <div>
                                <div className="single-service-spacer"></div>
                                <div className="single-service-title-wrapper">
                                    <div className="single-service-title">
                                        <AnimateOnScroll animation="fadeInRight" speed="slow">
                                            <div className="sub-heading">
                                                <i className="fa-regular fa-circle-dot"></i>
                                                <span>Our Expertise</span>
                                            </div>
                                        </AnimateOnScroll>
                                        <AnimateOnScroll animation="fadeInRight" speed="normal">
                                            <h3 className="title-heading">
                                                High-Converting Landing Pages Built to Maximize Your Ad ROI
                                            </h3>
                                        </AnimateOnScroll>
                                        <p>
                                            Launch fast, message-matched campaign pages engineered to turn paid clicks into qualified leads, demos, and sales.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="single-service-spacer"></div>
                        </div>
                    </div>

                    <div className="row row-cols-lg-2 row-cols-1 grid-spacer-5">
                        <div className="col col-lg-8">
                            <div className="d-flex flex-column gspace-2">
                                <h4>Overview</h4>
                                <p>
                                    Darkmetrix designs dedicated landing pages that match your ad copy and speak directly to buyer intent. Instead of sending paid traffic to cluttered homepages, we build focused pages with clear value propositions, social proof, and frictionless lead forms.
                                    <br />
                                    Whether you are running Google Ads, Meta campaigns, or product launches, we help you lower cost per lead and capture more demand.
                                </p>
                                <div className="row row-cols-md-2 row-cols-1 grid-spacer-2 grid-spacer-md-3">
                                    <div className="col">
                                        <div className="image-container">
                                            <img
                                                src="/assets/images/dummy-img-600x400.jpg"
                                                alt="Service Image"
                                                className="img-fluid"
                                            />
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="image-container">
                                            <img
                                                src="/assets/images/dummy-img-600x400.jpg"
                                                alt="Service Image"
                                                className="img-fluid"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="card service-included">
                                    <h4>What's Included</h4>
                                    <div className="underline-accent-short"></div>
                                    <p>
                                        Our landing page development services cover copy structure, responsive UI design, form wiring, and tracking setup.
                                    </p>
                                    <div className="row row-cols-md-2 row-cols-1 grid-spacer-2">
                                        <div className="col">
                                            <ul className="check-list">
                                                <li>Message-Matched Hero & Offer Layout</li>
                                                <li>Responsive Mobile-First Design</li>
                                                <li>Lead Form & CRM Integration</li>
                                                <li>Social Proof & Trust Section Setup</li>
                                                <li>Ultra-Fast Page Load Optimization</li>
                                            </ul>
                                        </div>
                                        <div className="col">
                                            <ul className="check-list">
                                                <li>Conversion Pixel & Event Tracking</li>
                                                <li>A/B Test Variant Layouts</li>
                                                <li>SEO & Accessibility Basics</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <h4>Why Choose Dark Metrix for Landing Page Development?</h4>
                                <p>
                                    Every section on the page has one job: guide the visitor toward taking action quickly and confidently.
                                </p>

                                <div className="row row-cols-2">
                                    <div className="col">
                                        <div className="d-flex flex-column gspace-2">
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Focused Conversions</h5>
                                                    <p>Zero distractions—built strictly around your campaign goal.</p>
                                                </div>
                                            </div>
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Lightning Fast Load</h5>
                                                    <p>Instant rendering so mobile ad visitors never bounce.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="d-flex flex-column gspace-2">
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Brand Matched</h5>
                                                    <p>Seamless visual alignment with your ads and core identity.</p>
                                                </div>
                                            </div>
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Tracking Ready</h5>
                                                    <p>Clean event setup for accurate ROAS and CPA measurement.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col col-lg-4">
                            <div className="d-flex flex-column flex-md-row flex-lg-column justify-content-between gspace-5">
                                <div className="card service-recent">
                                    <h4>Recent Services</h4>
                                    <div className="underline-accent-short"></div>
                                    <ul className="single-service-list">
                                        {services.map((service) => (
                                            <li key={service.id}>
                                                <a href={service.link} className="hover:underline">
                                                    {service.title}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="cta-service-banner">
                                    <div className="spacer"></div>
                                    <h3 className="title-heading">Transform Your Business with Dark Metrix!</h3>
                                    <p>
                                        Take your digital marketing to the next level with data-driven strategies and innovative solutions. Let's create something amazing together!
                                    </p>
                                    <div className="link-wrapper">
                                        <a href="/about">Read More</a>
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

export default LandingPageDevelopmentSection;