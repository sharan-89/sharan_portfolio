import type { Metadata } from "next";
import ProjectLayout from "../components/projects/project-layout";

export const metadata: Metadata = {
    title: "Healio | Sharan M Neeli",
    description: "A patient-centered medical mobile app built by Sharan M Neeli.",
};

const techStack = [
    { category: "Frontend", items: ["React Native", "Expo", "Redux"] },
    { category: "Backend", items: ["Node.js", "Express", "Socket.io"] },
    { category: "Database", items: ["MongoDB"] },
];

const features = [
    { title: "Appointment Booking", desc: "Easily schedule, reschedule, or cancel doctor appointments." },
    { title: "Telemedicine", desc: "Secure video consultations with healthcare professionals." },
    { title: "Prescription Management", desc: "Digital prescriptions and automated medication reminders." },
    { title: "Health Records", desc: "Securely store and access medical history and test results." },
];

const highlights = [
    "Designed a calming, accessible UI/UX tailored for patients of all ages.",
    "Implemented real-time video calling for telemedicine using WebRTC and Socket.io.",
    "Integrated HIPAA-compliant data storage for medical records using encrypted MongoDB.",
    "Built a push notification system for medication and appointment reminders."
];

export default function HealioPage() {
    return (
        <ProjectLayout
            title="Healio"
            subtitle="Patient-Centered Medical App"
            role="Mobile Developer"
            timeline="2025 · Conceptual Project"
            heroImage="/images/work/work-img-1.jpg"
            overview={
                <p>
                    Healio is a telemedicine and healthcare management application focused on accessibility and patient comfort. By simplifying complex healthcare processes like appointment scheduling and medical record management, Healio bridges the gap between patients and healthcare providers. The app features a soothing color palette and large, easy-to-read typography to ensure a stress-free experience for users seeking medical assistance.
                </p>
            }
            highlights={highlights}
            techStack={techStack}
            features={features}
            galleryImages={[
                "/images/work/work-img-1.jpg",
                "/images/work/work-img-2.jpg",
                "/images/work/work-img-5.jpg",
                "/images/work/work-img-6.jpg",
                "/images/work/work-img-3.jpg"
            ]}
            nextProject={{
                title: "CryptoDash",
                link: "/cryptodash",
                image: "/images/work/work-img-3.jpg"
            }}
        />
    );
}
