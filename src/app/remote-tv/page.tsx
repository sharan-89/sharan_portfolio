import type { Metadata } from "next";
import ProjectLayout from "../components/projects/project-layout";

export const metadata: Metadata = {
    title: "Remote TV | Sharan M Neeli",
    description: "Smart Remote Control Management Platform built by Sharan M Neeli at iFocus Systec.",
};

const techStack = [
    { category: "Frontend", items: ["React", "Tailwind CSS"] },
    { category: "Backend", items: ["Java", "Spring Boot", "WebSocket"] },
    { category: "Database", items: ["PostgreSQL"] },
    { category: "DevOps", items: ["GitHub"] },
];

const highlights = [
    "Built device registration and remote control management system",
    "Developed content scheduling engine for display screens",
    "Implemented real-time device status monitoring and alerts",
    "Designed an admin dashboard for managing multiple devices and channels",
    "Integrated secure authentication and role-based access control",
];

export default function RemoteTVPage() {
    return (
        <ProjectLayout
            title="Remote TV"
            subtitle="Smart Remote Control Management Platform"
            role="Full Stack Developer"
            timeline="2025 · iFocus Systec"
            heroImage="/images/work/work-img-6.jpg"
            overview={
                <p>
                    Remote TV is a platform designed to manage and control TV/display devices remotely — enabling content scheduling, device monitoring, and remote operations through a clean web dashboard. Built for reliability and real-time control across multiple devices.
                </p>
            }
            highlights={highlights}
            techStack={techStack}
            features={[]}
            galleryImages={[
                "/images/work/work-img-6.jpg",
                "/images/work/work-img-4.jpg",
                "/images/work/work-img-5.jpg",
                "/images/work/work-img-2.jpg",
                "/images/work/work-img-1.jpg"
            ]}
            nextProject={{
                title: "ValidProfile",
                link: "/validprofile",
                image: "/images/work/work-img-1.jpg"
            }}
        />
    );
}
