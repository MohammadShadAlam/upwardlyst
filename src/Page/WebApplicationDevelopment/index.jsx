"use client";

import BannerInnerSection from "../../Components/Banner/Inner";
import WebApplicationDevelopmentSection from "../../Components/Services/WebApplicationDevelopmentSection";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import NewsletterSection from "../../Components/Form/Newsletter";

const WebApplicationDevelopmentPage = () => {
    return (
        <>
            <BannerInnerSection
                title="Web Application Development"
                currentPage="Web Application Development"
            />
            <WebApplicationDevelopmentSection />
            <TestimonialSection />
            <NewsletterSection />
        </>
    );
};

export default WebApplicationDevelopmentPage;
