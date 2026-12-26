"use client";

import React from "react";
import HeadTitle from "../../Components/Head/HeadTitle";
import BannerInnerSection from "../../Components/Banner/Inner";
import NewsletterSection from "../../Components/Form/Newsletter";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import FaqSection from "../../Components/FAQs/faq";
import DesignAndBrandingSection from "../../Components/Services/DesignAndBrandingSection";

function DesignAndBrandingPage() {
    return (
        <>
            <HeadTitle title="Design and Branding - Dark Metrix - Digital Marketing Agency" />
            <BannerInnerSection title="Design and Branding" currentPage="Services Details" />
            <DesignAndBrandingSection />
            <TestimonialSection />
            <NewsletterSection />
            <FaqSection />
        </>
    );
}

export default DesignAndBrandingPage;