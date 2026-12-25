"use client";

import BannerInnerSection from "../../Components/Banner/Inner";
import EmailMarketingSection from "../../Components/Services/EmailMarketingSection";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import NewsletterSection from "../../Components/Form/Newsletter";

const EmailMarketingPage = () => {
    return (
        <>
            <BannerInnerSection
                title="Email Marketing"
                currentPage="Email Marketing"
            />
            <EmailMarketingSection />
            <TestimonialSection />
            <NewsletterSection />
        </>
    );
};

export default EmailMarketingPage;
