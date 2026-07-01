import type { Metadata } from "next";
import ProjectLayout from "../components/projects/project-layout";

export const metadata: Metadata = {
    title: "ValidProfile | Sharan M Neeli",
    description: "AI-powered profile management and career optimization platform built by Sharan M Neeli at PVH Software Solutions.",
};

const techStack = [
    { category: "Backend", items: ["Java", "Spring Boot", "Spring Security", "REST APIs"] },
    { category: "Database", items: ["MySQL", "MongoDB"] },
    { category: "Security", items: ["JWT", "Refresh Tokens", "CSRF", "RBAC"] },
    { category: "AI & Integrations", items: ["Generative AI", "Browser Extensions"] },
    { category: "DevOps", items: ["DigitalOcean", "GitHub Actions"] },
];

const features = [
    { title: "AI Profile Management", desc: "Generative AI capabilities to enhance profile management and automate career-related workflows." },
    { title: "Resume Optimization", desc: "AI-powered resume optimization with ATS scoring, job description matching, and resume tailoring." },
    { title: "Secure Authentication", desc: "JWT-based authentication with refresh tokens, CSRF protection, and role-based access control." },
    { title: "User Management", desc: "Scalable user management modules and role-based access systems for multiple user types." },
    { title: "Browser Extensions", desc: "Productivity extensions to streamline candidate profile management and daily workflows." },
    { title: "CI/CD Pipelines", desc: "GitHub Actions pipelines for automated builds, testing, and production releases on DigitalOcean." },
];

const k = (text: string) => <span className="text-black font-semibold">{text}</span>;

const highlights = [
    <span key="1">Developed backend services and {k("REST APIs")} using {k("Java")}, {k("Spring Boot")}, {k("Spring Security")}, {k("MySQL")}, and {k("MongoDB")}</span>,
    <span key="2">Implemented secure authentication and authorization using {k("JWT")}, {k("Refresh Tokens")}, {k("CSRF Protection")}, and {k("Role-Based Access Control (RBAC)")}</span>,
    <span key="3">Designed scalable user management modules and role-based access systems for multiple user types</span>,
    <span key="4">Integrated {k("Generative AI")} capabilities to enhance profile management and workflow automation</span>,
    <span key="5">Built an AI-powered resume optimization platform with {k("ATS scoring")}, job description matching, and resume tailoring features</span>,
    <span key="6">Developed browser extensions to streamline candidate profile management and productivity workflows</span>,
    <span key="7">Managed deployments on {k("DigitalOcean")} and implemented {k("GitHub Actions")} CI/CD pipelines for automated releases</span>,
    <span key="8">Collaborated on feature development, debugging, testing, code reviews, and production support activities</span>,
];

export default function ValidProfilePage() {
    return (
        <ProjectLayout
            title="ValidProfile"
            subtitle="AI-Powered Profile Management & Career Optimization"
            role="Intern Developer"
            timeline="Mar 2024 – Feb 2025 · PVH Software Solutions"
            liveLink="https://validprofile.com"
            heroImage="/images/work/work-img-1.jpg"
            overview={
                <p>
                    ValidProfile is an AI-powered profile management and career optimization platform built to help professionals manage their profiles, optimize resumes, and improve job application outcomes. The platform combines secure backend services with Generative AI to deliver ATS scoring, job description matching, resume tailoring, and workflow automation. Role-based access control supports multiple user types, while browser extensions streamline day-to-day profile management. Deployments run on DigitalOcean with GitHub Actions CI/CD pipelines for reliable, automated releases.
                </p>
            }
            highlights={highlights}
            techStack={techStack}
            features={features}
            galleryImages={[
                "/images/work/work-img-3.jpg",
                "/images/work/work-img-1.jpg",
                "/images/work/work-img-6.jpg",
                "/images/work/work-img-4.jpg",
                "/images/work/work-img-2.jpg"
            ]}
            nextProject={{
                title: "Qwikhire",
                link: "/qwikhire",
                image: "/images/work/work-img-5.jpg"
            }}
        />
    );
}
