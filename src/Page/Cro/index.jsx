"use client";

import BannerInnerSection from "../../Components/Banner/Inner";
import CroSection from "../../Components/Services/CroSection";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import NewsletterSection from "../../Components/Form/Newsletter";

const CroPage = () => {
    return (
        <>
            <BannerInnerSection
                title="Conversion Rate Optimization (CRO)"
                currentPage="Conversion Rate Optimization (CRO)"
            />
            <CroSection />
            <TestimonialSection />
            <NewsletterSection />
        </>
    );
};

export default CroPage;
