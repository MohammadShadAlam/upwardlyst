"use client";

import React, { useState } from "react";
import AnimateOnScroll from "../Hooks/AnimateOnScroll";

const RECIPIENT_EMAIL = "hello.darkmetrix@gmail.com";

function NewsletterSection() {
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const validateEmail = (value) => {
        const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return pattern.test(value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const trimmedEmail = email.trim();

        if (trimmedEmail === "") {
            setErrorMessage("This field is required");
            setError(true);
            setSuccess(false);
            return;
        }

        if (!validateEmail(trimmedEmail)) {
            setErrorMessage("Invalid email format");
            setError(true);
            setSuccess(false);
            return;
        }

        setIsSubmitting(true);
        setError(false);

        try {
            const response = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    Subscriber_Email: trimmedEmail,
                    _subject: `DarkMetrix Newsletter Signup: ${trimmedEmail}`,
                    _replyto: trimmedEmail,
                    _captcha: "false",
                    _template: "table",
                }),
            });

            const data = await response.json().catch(() => null);

            if (!response.ok || (data && data.success === "false")) {
                throw new Error("Subscription failed");
            }

            setSuccess(true);
            setError(false);
            setErrorMessage("");
            setEmail("");

            setTimeout(() => setSuccess(false), 4000);
        } catch {
            setErrorMessage("Could not subscribe right now. Please try again.");
            setError(true);
            setSuccess(false);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="section">
            <div className="hero-container">
                <div className="newsletter-wrapper">
                    <div className="newsletter-layout">
                        <div className="spacer"></div>
                        <div className="d-flex flex-column gspace-5 position-relative z-2">
                            <AnimateOnScroll animation="fadeInLeft" speed="normal">
                                <div className="d-flex flex-column gspace-2">
                                    <h3 className="title-heading">Stay Ahead in Digital Marketing</h3>
                                    <p>
                                        Get practical SEO, paid media and growth strategies delivered straight to your inbox. No noise, just useful insights!
                                    </p>
                                </div>
                            </AnimateOnScroll>

                            {success && (
                                <div className="alert success">
                                    <span className="check-icon">
                                        <i className="fa-solid fa-2xl fa-check"></i>
                                    </span>
                                    <p className="text-center">Thank you! Form submitted successfully.</p>
                                </div>
                            )}

                            {error && (
                                <div className="alert error">
                                    <span className="cross-icon">
                                        <i className="fa-solid fa-2xl fa-xmark"></i>
                                    </span>
                                    <p className="text-center">{errorMessage}</p>
                                </div>
                            )}

                            <AnimateOnScroll animation="fadeInRight" speed="normal">
                                <form
                                    id="newsletterForm"
                                    onSubmit={handleSubmit}
                                    className="needs-validation"
                                    noValidate
                                >
                                    <div className="input-container">
                                        <input
                                            type="email"
                                            name="newsletter-email"
                                            id="newsletter-email"
                                            placeholder="Give your best email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className={error ? "error-border" : ""}
                                            required
                                        />
                                        {error && (
                                            <div className="error-text">{errorMessage}</div>
                                        )}
                                    </div>
                                    <button
                                        className="btn btn-accent"
                                        type="submit"
                                        disabled={isSubmitting}
                                    >
                                        <span className="btn-title">
                                            <span>{isSubmitting ? "Subscribing..." : "Subscribe"}</span>
                                        </span>
                                        <span className="icon-circle">
                                            <i className="fa-solid fa-arrow-right"></i>
                                        </span>
                                    </button>
                                </form>
                            </AnimateOnScroll>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default NewsletterSection;