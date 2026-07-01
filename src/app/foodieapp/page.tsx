import type { Metadata } from "next";
import ProjectLayout from "../components/projects/project-layout";

export const metadata: Metadata = {
    title: "FoodieApp | Sharan M Neeli",
    description: "An on-demand food delivery platform built by Sharan M Neeli.",
};

const techStack = [
    { category: "Frontend", items: ["React", "Next.js", "Zustand", "Tailwind CSS"] },
    { category: "Backend", items: ["Python", "Django", "Celery", "PostgreSQL"] },
    { category: "Infrastructure", items: ["AWS", "Docker", "Google Maps API"] },
];

const features = [
    { title: "Live Order Tracking", desc: "Real-time GPS tracking of delivery drivers integrated with Google Maps." },
    { title: "Smart Recommendations", desc: "AI-driven restaurant and dish recommendations based on past orders." },
    { title: "Restaurant Dashboard", desc: "Dedicated portal for restaurant owners to manage menus and process incoming orders." },
    { title: "Automated Dispatch", desc: "Algorithmic matching of orders to the nearest available delivery driver." },
];

const highlights = [
    "Architected a scalable backend system handling thousands of concurrent real-time tracking updates.",
    "Integrated Google Maps API for accurate geocoding, route calculation, and ETA predictions.",
    "Built a modular frontend architecture with Next.js and Zustand for complex state management.",
    "Implemented automated background tasks using Celery and Redis for order status updates."
];

export default function FoodieAppPage() {
    return (
        <ProjectLayout
            title="FoodieApp"
            subtitle="On-Demand Food Delivery Platform"
            role="Lead Full Stack Developer"
            timeline="2023 · Conceptual Project"
            heroImage="/images/work/work-img-2.jpg"
            overview={
                <p>
                    FoodieApp is a complete ecosystem for on-demand food delivery, comprising a consumer-facing application, a restaurant management portal, and a driver dispatch system. The platform was built to solve logistical challenges in last-mile delivery by utilizing advanced routing algorithms and real-time location tracking. The user interface prioritizes speed and convenience, allowing hungry users to find, customize, and order their favorite meals in just a few taps.
                </p>
            }
            highlights={highlights}
            techStack={techStack}
            features={features}
            galleryImages={[
                "/images/work/work-img-2.jpg",
                "/images/work/work-img-4.jpg",
                "/images/work/work-img-5.jpg",
                "/images/work/work-img-1.jpg",
                "/images/work/work-img-6.jpg"
            ]}
            nextProject={{
                title: "ShopEase",
                link: "/shopease",
                image: "/images/work/work-img-5.jpg"
            }}
        />
    );
}
