"use client";

import React from "react";
import HeadTitle from "../../Components/Head/HeadTitle";
import BannerInnerSection from "../../Components/Banner/Inner";
import NewsletterSection from "../../Components/Form/Newsletter";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import FaqSection from "../../Components/FAQs/faq";

// Naya component yahan import kiya hai
import AiAutomationSection from "../../Components/Services/AiAutomationSection";

function AiAutomationPage() {
    return (
        <>
            <HeadTitle title="AI Automation - Dark Metrix - Digital Marketing Agency" />
            <BannerInnerSection currentPage="Services Details" title="AI Automation" />

            {/* Ye raha aapka same-to-same service design */}
            <AiAutomationSection />

            <TestimonialSection />
            <NewsletterSection />
            <FaqSection />
        </>
    );
}

export default AiAutomationPage;