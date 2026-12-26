import React from "react";
import { services } from "../../Data/ServiceData";
import AnimateOnScroll from "../Hooks/AnimateOnScroll";

const DesignAndBrandingSection = () => {
    return (
        <div className="section pb-0">
            <div className="hero-container">
                <div className="d-flex flex-column gspace-5">
                    <div className="image-container">
                        <img
                            src="/assets/images/dummy-img-600x400.jpg"
                            alt="Design and Branding Service"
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
                                                Build Memorable Brands &amp; High-Impact Digital Design
                                            </h3>
                                        </AnimateOnScroll>
                                        <p>
                                            Create cohesive brand identities, intuitive UI/UX experiences, and sharp visual systems that earn trust and drive conversions.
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
                                    Dark Metrix provides design and branding services built to turn your business into a recognizable, authoritative brand. We combine visual identity strategy, UI/UX design, design systems, and marketing creatives so every touchpoint feels consistent and intentional.
                                    <br />From logo systems and brand guidelines to web and product interfaces, every asset is crafted for clarity, recall, and measurable business growth.
                                </p>
                                <div className="row row-cols-md-2 row-cols-1 grid-spacer-2 grid-spacer-md-3">
                                    <div className="col">
                                        <div className="image-container">
                                            <img
                                                src="/assets/images/dummy-img-600x400.jpg"
                                                alt="Brand Identity Design"
                                                className="img-fluid"
                                            />
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="image-container">
                                            <img
                                                src="/assets/images/dummy-img-600x400.jpg"
                                                alt="UI UX Design System"
                                                className="img-fluid"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="card service-included">
                                    <h4>What&apos;s Included</h4>
                                    <div className="underline-accent-short"></div>
                                    <p>
                                        Our design and branding services connect strategy, visual craft, and usability to help you launch consistent, scalable brand experiences.
                                    </p>
                                    <div className="row row-cols-md-2 row-cols-1 grid-spacer-2">
                                        <div className="col">
                                            <ul className="check-list">
                                                <li>Brand Strategy &amp; Positioning</li>
                                                <li>Logo &amp; Visual Identity System</li>
                                                <li>Color Palette &amp; Typography Guidelines</li>
                                                <li>UI/UX Wireframing &amp; Prototyping</li>
                                            </ul>
                                        </div>
                                        <div className="col">
                                            <ul className="check-list">
                                                <li>Website &amp; Mobile App Interface Design</li>
                                                <li>Design Systems &amp; Component Libraries</li>
                                                <li>Social Media &amp; Ad Creative Templates</li>
                                                <li>Brand Kit &amp; Handoff Documentation</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <h4>Why Choose Dark Metrix for Design and Branding?</h4>
                                <p>
                                    We don&apos;t design just for decoration. Every layout, color choice, and interaction is built around user clarity, brand recall, and conversion goals.
                                </p>

                                <div className="row row-cols-2">
                                    <div className="col">
                                        <div className="d-flex flex-column gspace-2">
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Cohesive Brand Identity</h5>
                                                    <p>Consistent visuals across web, social, and print.</p>
                                                </div>
                                            </div>
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>User-First UI/UX</h5>
                                                    <p>Clean flows that reduce friction and boost signups.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="d-flex flex-column gspace-2">
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Developer-Ready Systems</h5>
                                                    <p>Reusable tokens and components for faster builds.</p>
                                                </div>
                                            </div>
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Growth-Aligned Creatives</h5>
                                                    <p>Assets designed for campaigns and long-term scale.</p>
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
                                        Take your digital marketing to the next level with data-driven strategies and innovative solutions. Let&apos;s create something amazing together!
                                    </p>
                                    <div className="link-wrapper">
                                        <a href="about">Read More</a>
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

export default DesignAndBrandingSection;