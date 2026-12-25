"use client";

import BannerInnerSection from "../../Components/Banner/Inner";
import MobileAppDevelopmentSection from "../../Components/Services/MobileAppDevelopmentSection";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import NewsletterSection from "../../Components/Form/Newsletter";

const MobileAppDevelopmentPage = () => {
    return (
        <>
            <BannerInnerSection
                title="Mobile App Development"
                currentPage="Mobile App Development"
            />
            <MobileAppDevelopmentSection />
            <TestimonialSection />
            <NewsletterSection />
        </>
    );
};

export default MobileAppDevelopmentPage;
