import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
    title: "Qwikhire | Sharan M Neeli",
    description: "AI-Driven Candidate Assessment & ATS Platform built by Sharan M Neeli at iFocus Systec.",
};

const techStack = [
    { category: "Frontend", items: ["React JS", "Tailwind CSS"] },
    { category: "Backend", items: ["Java", "Spring Boot", "Spring Security", "Microservices", "FastAPI", "Python"], grid: true },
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

const highlights: ReactNode[] = [
    <>Implemented role-based login with {k("JWT")} authentication, {k("refresh token")} rotation, and {k("CSRF token")} protection across all user roles</>,
    <>Built on a {k("microservice architecture")} with an {k("API Gateway")} as the single entry point routing requests to independent backend services</>,
    <>Developed the complete {k("candidate test portal")} with 4 rounds: {k("General")}, {k("Position")}, {k("Coding")}, and {k("Aptitude")} with AI-powered evaluation</>,
    <>Integrated {k("OpenAI")} and {k("FastAPI")} for AI-driven question generation, answer analysis, and assessment scoring across all rounds</>,
    <>Integrated {k("AssemblyAI")} for speech-to-text and {k("OpenAI TTS")} for text-to-speech in the conversational interview round</>,
    <>Implemented {k("Judge0")} for live coding round execution with real-time test case validation across multiple languages</>,
    <>Built complete {k("AI candidate report")} with per-question analysis covering strengths, weaknesses, and overall performance</>,
    <>Implemented proctoring with suspicious activity detection including {k("no face")}, {k("multiple faces")}, {k("screen recording")}, and {k("camera capture")} stored on {k("GCP")}</>,
    <>Implemented {k("Redis")} for backend session management and fast token state handling across microservices</>,
    <>Built a {k("queue system")} for report generation so concurrent report requests are processed sequentially without conflicts</>,
    <>Assisted in deployment and creation of {k("GCP Cloud Run")} services for scalable cloud infrastructure</>,
];

export default function QwikhirePage() {
    return (
        <main className="min-h-screen bg-white pt-32 pb-20">
            <div className="container mx-auto px-4 max-w-5xl">

                {/* Header */}
                <div className="border-b border-black/10 pb-8 mb-10">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <div className="flex items-end gap-3 mb-2">
                                <h1 className="text-5xl md:text-6xl font-bold text-black">Qwikhire</h1>
                                <a
                                    href="https://qwikhire.ai"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-400 bg-blue-50 text-blue-500 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-colors duration-200 whitespace-nowrap mb-5"
                                >
                                    qwikhire.ai ↗
                                </a>
                            </div>
                            <p className="text-lg text-primary font-medium">AI-Driven Candidate Assessment & ATS Platform</p>
                        </div>
                        <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
                            <span className="text-sm bg-primary/10 text-primary px-4 py-1.5 rounded-full font-medium whitespace-nowrap">
                                Full Stack Developer
                            </span>
                            <span className="text-sm text-secondary whitespace-nowrap">Mar 2025 – Present · iFocus Systec</span>
                        </div>
                    </div>
                </div>

                {/* Overview — full width */}
                <section className="mb-10">
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-black mb-4">Overview</h2>
                    <p className="text-base text-secondary leading-relaxed">
                        Qwikhire is an online AI-driven ATS platform built to help companies shortlist the right candidates through automated assessments. It conducts a structured four-round test portal covering General, Position-based, Coding, and Aptitude rounds, all powered by AI. A complete proctoring system monitors candidates in real time, detecting suspicious activity such as multiple faces or screen recording. After each test, the platform generates a detailed AI report analyzing every question and answer with insights into strengths, weaknesses, and overall performance, enabling companies to make confident hiring decisions without manual effort.
                    </p>
                </section>

                {/* What I Built (left) + Tech Stack (right) */}
                <div className="flex flex-col md:flex-row gap-8 items-start mb-14">

                    {/* Left: What I Built */}
                    <div className="flex-1 min-w-0">
                        <section>
                            <h2 className="text-sm font-semibold uppercase tracking-widest text-black mb-5">What I Built</h2>
                            <ul className="space-y-4">
                                {highlights.map((h, i) => (
                                    <li key={i} className="flex items-start gap-4">
                                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                                        <span className="text-base text-secondary leading-relaxed">{h}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>

                    {/* Right: Tech Stack */}
                    <div className="shrink-0 w-52">
                        <h2 className="text-sm font-semibold uppercase tracking-widest text-black mb-5">Tech Stack</h2>
                        <div className="flex flex-col gap-5">
                            {techStack.map(({ category, items, grid }) => (
                                <div key={category}>
                                    <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">{category}</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {items.flatMap((t, i) => {
                                            const pill = (
                                                <span
                                                    key={t}
                                                    className="text-sm font-medium px-3 py-1.5 rounded-full border border-gray-300 bg-gray-100 text-gray-700 w-fit"
                                                >
                                                    {t}
                                                </span>
                                            );
                                            const br = grid && (i + 1) % 3 === 0 && i !== items.length - 1
                                                ? <div key={`br-${i}`} className="w-full" />
                                                : null;
                                            return br ? [pill, br] : [pill];
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Features — full width */}
                <section>
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-black mb-6">Features</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {features.map(({ title, desc }) => (
                            <div key={title} className="p-4 rounded-xl border border-gray-200 bg-gray-50">
                                <p className="text-sm font-semibold text-black mb-1">{title}</p>
                                <p className="text-xs text-secondary leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    );
}
