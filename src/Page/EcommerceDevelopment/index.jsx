"use client";

import BannerInnerSection from "../../Components/Banner/Inner";
import EcommerceDevelopmentSection from "../../Components/Services/EcommerceDevelopmentSection";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import NewsletterSection from "../../Components/Form/Newsletter";

const EcommerceDevelopmentPage = () => {
    return (
        <>
            <BannerInnerSection
                title="E-commerce Development"
                currentPage="E-commerce Development"
            />
            <EcommerceDevelopmentSection />
            <TestimonialSection />
            <NewsletterSection />
        </>
    );
};

export default EcommerceDevelopmentPage;
