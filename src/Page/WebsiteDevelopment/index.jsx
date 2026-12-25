"use client";

import React from "react";
import HeadTitle from "../../Components/Head/HeadTitle";
import BannerInnerSection from "../../Components/Banner/Inner";
import NewsletterSection from "../../Components/Form/Newsletter";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import FaqSection from "../../Components/FAQs/faq";
import WebsiteDevelopmentSection from "../../Components/Services/WebsiteDevelopmentSection";

function WebsiteDevelopmentPage(){
    return(
        <>
           <HeadTitle title="Website Development - Dark Metrix - Digital Marketing Agency"/>
            <BannerInnerSection title="Website Development" currentPage="Services Details" />
           <WebsiteDevelopmentSection/>
            <TestimonialSection />
            <NewsletterSection />
            <FaqSection />
        </>
    );
}

export default WebsiteDevelopmentPage;
