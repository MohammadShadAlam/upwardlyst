"use client";

import BannerInnerSection from "../../Components/Banner/Inner";
import LandingPageDevelopmentSection from "../../Components/Services/LandingPageDevelopmentSection";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import NewsletterSection from "../../Components/Form/Newsletter";

const LandingPageDevelopmentPage = () => {
    return (
        <>
            <BannerInnerSection
                title="Landing Page Development"
                currentPage="Landing Page Development"
            />
            <LandingPageDevelopmentSection />
            <TestimonialSection />
            <NewsletterSection />
        </>
    );
};

export default LandingPageDevelopmentPage;
