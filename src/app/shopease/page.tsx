import type { Metadata } from "next";
import ProjectLayout from "../components/projects/project-layout";

export const metadata: Metadata = {
    title: "ShopEase | Sharan M Neeli",
    description: "A comprehensive e-commerce platform built by Sharan M Neeli.",
};

const techStack = [
    { category: "Frontend", items: ["Next.js", "React", "Tailwind CSS"] },
    { category: "Backend", items: ["Node.js", "Express", "Stripe API"] },
    { category: "Database", items: ["PostgreSQL", "Prisma"] },
];

const features = [
    { title: "Seamless Checkout", desc: "Optimized one-page checkout experience integrated with Stripe for secure payments." },
    { title: "Inventory Management", desc: "Real-time stock tracking and automated alerts for low inventory." },
    { title: "User Profiles", desc: "Custom user dashboards to track order history, save favorites, and manage addresses." },
    { title: "Advanced Search", desc: "Algolia-powered search with instant filtering and typo tolerance." },
];

const highlights = [
    "Built a high-performance storefront using Next.js App Router for optimal SEO and load times.",
    "Integrated Stripe for seamless payment processing and automated invoicing.",
    "Designed a responsive, mobile-first UI with Tailwind CSS.",
    "Implemented a scalable database schema using PostgreSQL and Prisma ORM."
];

export default function ShopEasePage() {
    return (
        <ProjectLayout
            title="ShopEase"
            subtitle="Next-Generation E-Commerce Platform"
            role="Lead Developer"
            timeline="2024 · Conceptual Project"
            heroImage="/images/work/work-img-5.jpg"
            overview={
                <p>
                    ShopEase is a conceptual e-commerce platform designed to provide a frictionless shopping experience. From blazing-fast product discovery powered by Algolia to a secure, seamless checkout flow via Stripe, every interaction was crafted to maximize conversion rates and user satisfaction. The backend architecture is built to handle high traffic volumes and complex inventory management in real-time.
                </p>
            }
            highlights={highlights}
            techStack={techStack}
            features={features}
            galleryImages={[
                "/images/work/work-img-5.jpg",
                "/images/work/work-img-4.jpg",
                "/images/work/work-img-2.jpg",
                "/images/work/work-img-3.jpg",
                "/images/work/work-img-1.jpg"
            ]}
            nextProject={{
                title: "FinTrack",
                link: "/fintrack",
                image: "/images/work/work-img-6.jpg"
            }}
        />
    );
}
