import type { Metadata } from "next";
import ProjectLayout from "../components/projects/project-layout";

export const metadata: Metadata = {
    title: "FinTrack | Sharan M Neeli",
    description: "An intuitive financial dashboard built by Sharan M Neeli.",
};

const techStack = [
    { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Recharts"] },
    { category: "Backend", items: ["Java", "Spring Boot"] },
    { category: "Database", items: ["MySQL"] },
];

const features = [
    { title: "Expense Tracking", desc: "Categorize and monitor daily expenses with beautiful visual charts." },
    { title: "Goal Setting", desc: "Set financial goals and track progress over time with automated projections." },
    { title: "Bank Integration", desc: "Connect multiple bank accounts securely using Plaid API." },
    { title: "Export Reports", desc: "Generate and export monthly financial statements in PDF or CSV formats." },
];

const highlights = [
    "Developed a robust backend architecture using Spring Boot to process thousands of transactions securely.",
    "Integrated Plaid API for seamless bank account synchronization.",
    "Built dynamic, interactive charts using Recharts for data visualization.",
    "Implemented JWT-based authentication with strict role-based access control."
];

export default function FinTrackPage() {
    return (
        <ProjectLayout
            title="FinTrack"
            subtitle="Intuitive Personal Finance Dashboard"
            role="Full Stack Developer"
            timeline="2024 · Conceptual Project"
            heroImage="/images/work/work-img-6.jpg"
            overview={
                <p>
                    FinTrack is a comprehensive personal finance dashboard that brings all your accounts, expenses, and financial goals into one unified view. The platform empowers users to take control of their financial health through beautiful data visualizations, automated expense categorization, and smart goal tracking. Security and data privacy were top priorities in the architecture, utilizing enterprise-grade encryption and secure bank integrations.
                </p>
            }
            highlights={highlights}
            techStack={techStack}
            features={features}
            galleryImages={[
                "/images/work/work-img-6.jpg",
                "/images/work/work-img-1.jpg",
                "/images/work/work-img-3.jpg",
                "/images/work/work-img-4.jpg",
                "/images/work/work-img-5.jpg"
            ]}
            nextProject={{
                title: "Healio",
                link: "/healio",
                image: "/images/work/work-img-1.jpg"
            }}
        />
    );
}
