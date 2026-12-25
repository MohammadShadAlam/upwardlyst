"use client";

import BannerInnerSection from "../../Components/Banner/Inner";
import WorkflowAutomationSection from "../../Components/Services/WorkflowAutomationSection";
import TestimonialSection from "../../Components/Testimonial/testimonial";
import NewsletterSection from "../../Components/Form/Newsletter";

const WorkflowAutomationPage = () => {
    return (
        <>
            <BannerInnerSection
                title="Business Workflow Automation"
                currentPage="Business Workflow Automation"
            />
            <WorkflowAutomationSection />
            <TestimonialSection />
            <NewsletterSection />
        </>
    );
};

export default WorkflowAutomationPage;
