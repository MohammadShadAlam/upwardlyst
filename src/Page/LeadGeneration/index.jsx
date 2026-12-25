"use client";

import BannerInnerSection from "../../Components/Banner/Inner";
import LeadGenerationSection from "../../Components/Services/LeadGenerationSection";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import NewsletterSection from "../../Components/Form/Newsletter";

const LeadGenerationPage = () => {
    return (
        <>
            <BannerInnerSection
                title="Lead Generation"
                currentPage="Lead Generation"
            />
            <LeadGenerationSection />
            <TestimonialSection />
            <NewsletterSection />
        </>
    );
};

export default LeadGenerationPage;
