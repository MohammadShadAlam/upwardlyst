"use client";

import BannerInnerSection from "../../Components/Banner/Inner";
import AeoGeoSection from "../../Components/Services/AeoGeoSection";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import NewsletterSection from "../../Components/Form/Newsletter";

const AeoGeoPage = () => {
    return (
        <>
            <BannerInnerSection
                title="AEO & GEO"
                currentPage="Answer Engine Optimization (AEO) & GEO"
            />
            <AeoGeoSection />
            <TestimonialSection />
            <NewsletterSection />
        </>
    );
};

export default AeoGeoPage;
