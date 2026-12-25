"use client";

import React, { useState } from "react";

const RECIPIENT_EMAIL = "hello.darkmetrix@gmail.com";

const ContactForm = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessageVisible, setSuccessMessageVisible] = useState(false);
  const [errorMessageVisible, setErrorMessageVisible] = useState(false);
  const [errorText, setErrorText] = useState("Oops! Please enter a valid email.");

  const validateEmail = (value) => {
    const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return pattern.test(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setErrorText("Oops! Please enter a valid email.");
      setErrorMessageVisible(true);
      setSuccessMessageVisible(false);
      setTimeout(() => setErrorMessageVisible(false), 3000);
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const firstName = (formData.get("first-name") || "").toString().trim();
    const lastName = (formData.get("last-name") || "").toString().trim();
    const subject = (formData.get("subject") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();

    setIsSubmitting(true);
    setErrorMessageVisible(false);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          "First Name": firstName,
          "Last Name": lastName,
          Email: email.trim(),
          Subject: subject || "New Project Inquiry",
          Message: message,
          _subject: `DarkMetrix Inquiry: ${subject || `${firstName} ${lastName}`.trim() || "New Message"}`,
          _replyto: email.trim(),
          _captcha: "false",
          _template: "table",
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || (data && data.success === "false")) {
        throw new Error("Submission failed");
      }

      setSuccessMessageVisible(true);
      setErrorMessageVisible(false);
      form.reset();
      setEmail("");
      setTimeout(() => setSuccessMessageVisible(false), 4000);
    } catch {
      setErrorText("Oops! Could not send message. Please try again.");
      setErrorMessageVisible(true);
      setSuccessMessageVisible(false);
      setTimeout(() => setErrorMessageVisible(false), 4000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-layout-wrapper">
      <div className="card form-layout">
        <h3 className="title-heading">Let&apos;s Talk About Your Next Project</h3>

        {successMessageVisible && (
          <div id="success-message" className="alert success">
            <span className="check-icon">
              <i className="fa-solid fa-check"></i>
            </span>
            <p className="text-center">Thank you! Message sent successfully.</p>
          </div>
        )}

        {errorMessageVisible && (
          <div id="error-message" className="alert error">
            <span className="cross-icon">
              <i className="fa-solid fa-xmark"></i>
            </span>
            <p className="text-center">{errorText}</p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          id="contactForm"
          className="form needs-validation"
        >
          <div className="row row-cols-md-2 row-cols-1 g-3">
            <div className="col">
              <input
                type="text"
                name="first-name"
                id="first-name"
                placeholder="First Name"
              />
            </div>
            <div className="col">
              <input
                type="text"
                name="last-name"
                id="last-name"
                placeholder="Last Name"
              />
            </div>
          </div>

          <div className="row row-cols-md-2 row-cols-1 g-3">
            <div className="col">
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="col">
              <input
                type="text"
                name="subject"
                id="subject"
                placeholder="Subject"
              />
            </div>
          </div>

          <textarea
            name="message"
            id="message"
            rows="5"
            placeholder="Message"
          ></textarea>

          <div className="form-button-container">
            <button type="submit" className="btn btn-accent" disabled={isSubmitting}>
              <span className="btn-title">
                <span>{isSubmitting ? "Sending..." : "Send a Message"}</span>
              </span>
              <span className="icon-circle">
                <i className="fa-solid fa-arrow-right"></i>
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;