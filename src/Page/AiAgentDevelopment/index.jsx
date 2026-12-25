"use client";

import BannerInnerSection from "../../Components/Banner/Inner";
import AiAgentDevelopmentSection from "../../Components/Services/AiAgentDevelopmentSection";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import NewsletterSection from "../../Components/Form/Newsletter";

const AiAgentDevelopmentPage = () => {
    return (
        <>
            <BannerInnerSection
                title="AI Agent Development"
                currentPage="AI Agent Development"
            />
            <AiAgentDevelopmentSection />
            <TestimonialSection />
            <NewsletterSection />
        </>
    );
};

export default AiAgentDevelopmentPage;
