import type { Metadata } from "next";
import ProjectLayout from "../components/projects/project-layout";

export const metadata: Metadata = {
    title: "Qwikhire | Sharan M Neeli",
    description: "AI-Driven Candidate Assessment & ATS Platform built by Sharan M Neeli at iFocus Systec.",
};

const techStack = [
    { category: "Frontend", items: ["React JS", "Tailwind CSS"] },
    { category: "Backend", items: ["Java", "Spring Boot", "Spring Security", "Microservices", "FastAPI", "Python"] },
    { category: "AI & Integrations", items: ["OpenAI", "AssemblyAI", "Judge0"] },
    { category: "Database & Cache", items: ["Redis", "MySQL", "MongoDB"] },
    { category: "DevOps", items: ["GCP Cloud Run", "GitHub"] },
];

const features = [
    { title: "AI-Driven Candidate Assessment", desc: "Four-round test portal covering General, Position-based, Coding, and Aptitude rounds, fully automated and AI-evaluated." },
    { title: "ATS & Candidate Shortlisting", desc: "Automatically shortlists candidates based on their test performance and AI score, removing manual screening overhead." },
    { title: "Complete Proctoring System", desc: "Real-time detection of suspicious activity including no face, multiple faces, screen recording, and camera capture stored on GCP." },
    { title: "AI Report Analysis", desc: "Detailed per-question AI analysis of candidate answers covering strengths, weaknesses, and overall performance metrics." },
    { title: "Microservice Architecture", desc: "Gateway server acts as the single entry point routing requests to independent backend services for scalability and isolation." },
    { title: "Queue-Based Report Generation", desc: "Report generation runs through a queue system so concurrent report requests are processed one at a time without conflicts." },
    { title: "Session & Redis Management", desc: "Backend sessions maintained using Redis for fast, reliable token and session state management across microservices." },
    { title: "Coding Round with Judge0", desc: "Live coding assessment execution powered by Judge0, supporting multiple languages with real-time test case validation." },
];

const k = (text: string) => <span className="text-black font-semibold">{text}</span>;

const highlights = [
    <span key="1">Implemented role-based login with {k("JWT")} authentication, {k("refresh token")} rotation, and {k("CSRF token")} protection across all user roles</span>,
    <span key="2">Built on a {k("microservice architecture")} with an {k("API Gateway")} as the single entry point routing requests to independent backend services</span>,
    <span key="3">Developed the complete {k("candidate test portal")} with 4 rounds: {k("General")}, {k("Position")}, {k("Coding")}, and {k("Aptitude")} with AI-powered evaluation</span>,
    <span key="4">Integrated {k("OpenAI")} and {k("FastAPI")} for AI-driven question generation, answer analysis, and assessment scoring across all rounds</span>,
    <span key="5">Integrated {k("AssemblyAI")} for speech-to-text and {k("OpenAI TTS")} for text-to-speech in the conversational interview round</span>,
    <span key="6">Implemented {k("Judge0")} for live coding round execution with real-time test case validation across multiple languages</span>,
    <span key="7">Built complete {k("AI candidate report")} with per-question analysis covering strengths, weaknesses, and overall performance</span>,
    <span key="8">Implemented proctoring with suspicious activity detection including {k("no face")}, {k("multiple faces")}, {k("screen recording")}, and {k("camera capture")} stored on {k("GCP")}</span>,
    <span key="9">Implemented {k("Redis")} for backend session management and fast token state handling across microservices</span>,
    <span key="10">Built a {k("queue system")} for report generation so concurrent report requests are processed sequentially without conflicts</span>,
    <span key="11">Assisted in deployment and creation of {k("GCP Cloud Run")} services for scalable cloud infrastructure</span>,
];

export default function QwikhirePage() {
    return (
        <ProjectLayout
            title="Qwikhire"
            subtitle="AI-Driven Candidate Assessment & ATS Platform"
            role="Full Stack Developer"
            timeline="Mar 2025 – Present · iFocus Systec"
            liveLink="https://qwikhire.ai"
            heroImage="/images/work/work-img-5.jpg"
            overview={
                <p>
                    Qwikhire is an online AI-driven ATS platform built to help companies shortlist the right candidates through automated assessments. It conducts a structured four-round test portal covering General, Position-based, Coding, and Aptitude rounds, all powered by AI. A complete proctoring system monitors candidates in real time, detecting suspicious activity such as multiple faces or screen recording. After each test, the platform generates a detailed AI report analyzing every question and answer with insights into strengths, weaknesses, and overall performance, enabling companies to make confident hiring decisions without manual effort.
                </p>
            }
            highlights={highlights}
            techStack={techStack}
            features={features}
            galleryImages={[
                "/images/work/work-img-1.jpg",
                "/images/work/work-img-2.jpg",
                "/images/work/work-img-3.jpg",
                "/images/work/work-img-4.jpg",
                "/images/work/work-img-5.jpg"
            ]}
            nextProject={{
                title: "Remote TV",
                link: "/remote-tv",
                image: "/images/work/work-img-6.jpg"
            }}
        />
    );
}
