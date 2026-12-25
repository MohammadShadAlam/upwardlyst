import React from "react";
import { services } from "../../Data/ServiceData";
import AnimateOnScroll from "../Hooks/AnimateOnScroll";

const CroSection = () => {
    return (
        <div className="section pb-0">
            <div className="hero-container">
                <div className="d-flex flex-column gspace-5">
                    <div className="image-container">
                        <img
                            src="/assets/images/dummy-img-600x400.jpg"
                            alt="Conversion Rate Optimization Service"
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
                                                Convert More Visitors Into Paying Customers Without Increasing Ad Spend
                                            </h3>
                                        </AnimateOnScroll>
                                        <p>
                                            Eliminate funnel friction, optimize landing pages, and run data-backed experiments to turn your existing traffic into measurable revenue growth.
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
                                    Darkmetrix helps brands squeeze maximum ROI from every visitor. Through heatmap analysis, user session reviews, and structured A/B testing, we uncover exactly why users drop off and fix the bottlenecks holding back your conversions.
                                    <br />
                                    Whether you want more form submissions, demo bookings, or checkout completions, we turn behavioral data into higher conversion rates.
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
                                        Our CRO services combine UX research, persuasive copy hierarchy, and rigorous testing to steadily lift your site performance.
                                    </p>
                                    <div className="row row-cols-md-2 row-cols-1 grid-spacer-2">
                                        <div className="col">
                                            <ul className="check-list">
                                                <li>Funnel & Drop-Off Audits</li>
                                                <li>Heatmap & Session Recording Analysis</li>
                                                <li>Landing Page UX & Copy Optimization</li>
                                                <li>Checkout & Form Friction Removal</li>
                                                <li>A/B & Multivariate Testing</li>
                                            </ul>
                                        </div>
                                        <div className="col">
                                            <ul className="check-list">
                                                <li>CTA & Offer Hierarchy Refinement</li>
                                                <li>Mobile Conversion Optimization</li>
                                                <li>KPI Dashboards & Test Reporting</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <h4>Why Choose Dark Metrix for CRO?</h4>
                                <p>
                                    We don't guess what works. Every design and copy change is backed by real user data and tested against clear revenue metrics.
                                </p>

                                <div className="row row-cols-2">
                                    <div className="col">
                                        <div className="d-flex flex-column gspace-2">
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Data-Backed Insights</h5>
                                                    <p>Decisions grounded in heatmaps, analytics, and user behavior.</p>
                                                </div>
                                            </div>
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Lower Acquisition Cost</h5>
                                                    <p>More conversions from the exact same traffic and ad budget.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="d-flex flex-column gspace-2">
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Faster Page Flows</h5>
                                                    <p>Streamlined experiences across desktop and mobile devices.</p>
                                                </div>
                                            </div>
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Continuous Testing</h5>
                                                    <p>Ongoing experiments that compound your conversion gains.</p>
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

export default CroSection;