import React from "react";
import { services } from "../../Data/ServiceData";
import AnimateOnScroll from "../Hooks/AnimateOnScroll";

const AiAgentDevelopmentSection = () => {
    return (
        <div className="section pb-0">
            <div className="hero-container">
                <div className="d-flex flex-column gspace-5">
                    <div className="image-container">
                        <img
                            src="/assets/images/dummy-img-600x400.jpg"
                            alt="AI Agent Development Service"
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
                                                Deploy Autonomous AI Agents That Handle Research, Support, and Ops
                                            </h3>
                                        </AnimateOnScroll>
                                        <p>
                                            Build custom, tool-connected AI agents that answer customer questions, qualify leads, and execute multi-step workflows around the clock.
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
                                    Darkmetrix develops practical AI agents tailored to your business data and tools. From retrieval-powered website chatbots that resolve customer inquiries to internal agents that summarize reports and route leads, we turn AI into a reliable team member.
                                    <br />
                                    Whether you want 24/7 customer support or faster internal operations, we design agents with clear guardrails and human oversight.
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
                                        Our AI agent development services cover knowledge base setup, tool integration, prompt engineering, and safety guardrails.
                                    </p>
                                    <div className="row row-cols-md-2 row-cols-1 grid-spacer-2">
                                        <div className="col">
                                            <ul className="check-list">
                                                <li>Custom RAG & Knowledge Base Setup</li>
                                                <li>Website Support & Lead-Qualifying Bots</li>
                                                <li>Multi-Step Tool & API Integrations</li>
                                                <li>Prompt Architecture & Guardrails</li>
                                                <li>CRM, Email & Ticket Routing Agents</li>
                                            </ul>
                                        </div>
                                        <div className="col">
                                            <ul className="check-list">
                                                <li>Response Evaluation & Fallback Handling</li>
                                                <li>Human-in-the-Loop Escalation Flows</li>
                                                <li>Usage Monitoring & Ongoing Tuning</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <h4>Why Choose Dark Metrix for AI Agent Development?</h4>
                                <p>
                                    We build grounded, dependable AI systems that use your actual business knowledge instead of generic, unreliable answers.
                                </p>

                                <div className="row row-cols-2">
                                    <div className="col">
                                        <div className="d-flex flex-column gspace-2">
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Grounded Responses</h5>
                                                    <p>Answers backed directly by your approved docs and data.</p>
                                                </div>
                                            </div>
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>24/7 Availability</h5>
                                                    <p>Instant support and lead capture without wait times.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="d-flex flex-column gspace-2">
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Tool Connected</h5>
                                                    <p>Agents that can book, route, and update systems directly.</p>
                                                </div>
                                            </div>
                                            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gspace-1">
                                                <i className="fa-regular fa-2x fa-circle-check accent-color"></i>
                                                <div className="d-flex flex-column gspace-0">
                                                    <h5>Safe & Controlled</h5>
                                                    <p>Built with clear boundaries and smooth human handoffs.</p>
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

export default AiAgentDevelopmentSection;