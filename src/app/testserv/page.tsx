import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
    title: "TestServ | Sharan M Neeli",
    description: "Test Management & QA Platform built by Sharan M Neeli at iFocus Systec.",
};

const techStack = [
    { category: "Frontend", items: ["React JS", "Axios", "Tailwind CSS"] },
    { category: "Backend", items: ["Java", "Spring Boot"] },
    { category: "Database", items: ["MySQL", "MongoDB"] },
    { category: "DevOps", items: ["DigitalOcean", "GitHub"] },
    { category: "Tools", items: ["Xray", "Jira"] },
];

const features = [
    {
        group: "API Automation",
        tagline: "Every aspect of API testing, now simplified and automated",
        items: [
            { title: "Test Case Generation", desc: "Create detailed, comprehensive test scenarios with the click of a button." },
            { title: "Schema Validation", desc: "Ensure your APIs meet their specifications flawlessly every time." },
            { title: "Relational API Testing", desc: "Simulate real-world use cases and API interactions with ease." },
            { title: "Centralized Repository of Reports", desc: "All your test data, organized in one secure, accessible hub." },
            { title: "Intelligent Report Analysis", desc: "Turn data into decisions with advanced analytical tools." },
        ],
    },
    {
        group: "FE Dashboard",
        tagline: "Real-time Insights, Clear Analytics, One Dashboard",
        items: [
            { title: "Centralized Reports", desc: "Get a bird's-eye view of your testing outcomes, all in one place." },
            { title: "Intelligent Report Analysis", desc: "Discover patterns, track progress, and identify issues before they escalate." },
        ],
    },
];

const k = (text: string) => <span className="text-black font-semibold">{text}</span>;

const highlights: ReactNode[] = [
    <>Implemented role-based login system using {k("Java")} backend with secure cookie-based session management for roles: Admin, Sub Admin, Manager, Team Leader, QA Tester, and Tester</>,
    <>Implemented {k("JWT")} authentication with {k("refresh token")} rotation and {k("CSRF token")} protection for secure, stateless session handling across all roles</>,
    <>Integrated {k("Xray")} with {k("Jira")} to auto-trigger bug reports, test case linking, and test execution tracking (passed / failed)</>,
    <>Built complete frontend with role-based access control, each role restricted to permitted views enforced via {k("React")} and {k("Axios")} interceptors</>,
    <>Configured {k("Axios")} with auth headers, cookie handling, and request/response interceptors for secure and consistent API communication</>,
    <>Built and maintained custom {k("React")} hooks for reusable buttons, {k("LocalStorage")} management, error handling, and shared UI utilities across the app</>,
    <>Designed and developed a Dashboard UI with real-time stats cards, task management views, and visual graphs for test execution analytics</>,
    <>Created and maintained full REST API suite covering {k("GET")}, {k("POST")}, {k("PUT")}, {k("PATCH")}, {k("DELETE")} with proper request validation across all platform features</>,
    <>Managed complete {k("Git")} workflow including branch creation, pull, merge, stash, and checkout across the team for clean and conflict-free delivery</>,
    <>Assisted in deploying the platform on {k("DigitalOcean")}, including server setup and environment configuration</>,
];

export default function TestServPage() {
    return (
        <main className="min-h-screen bg-white pt-32 pb-20">
            <div className="container mx-auto px-4 max-w-5xl">

                {/* Header */}
                <div className="border-b border-black/10 pb-8 mb-10">
                    <div className="flex items-center justify-between gap-6">
                        <div>
                            <div className="flex items-end gap-3 mb-2">
                                <h1 className="text-5xl md:text-6xl font-bold text-black">TestServ</h1>
                                <a
                                    href="https://testserv.ai"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-400 bg-blue-50 text-blue-500 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-colors duration-200 whitespace-nowrap mb-5"
                                >
                                    testserv.ai ↗
                                </a>
                            </div>
                            <p className="text-lg text-primary font-medium">Test Management & QA Platform</p>
                        </div>
                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                            <span className="text-sm bg-primary/10 text-primary px-4 py-1.5 rounded-full font-medium whitespace-nowrap">
                                Full Stack Developer
                            </span>
                            <span className="text-sm text-secondary whitespace-nowrap">2025 · iFocus Systec</span>
                        </div>
                    </div>
                </div>

                {/* Overview — full width */}
                <section className="mb-10">
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-black mb-4">Overview</h2>
                    <p className="text-base text-secondary leading-relaxed">
                        TestServ is an AI-powered API automation testing platform built to simplify and accelerate the entire API testing lifecycle. It automates test case generation, schema validation, relational API testing, and intelligent report analysis so teams can move fast without manual overhead. The platform integrates directly with Jira and Xray, enabling automatic bug triggering, test case linking, and real-time tracking of test executions including passed and failed results. A dynamic FE dashboard gives testing teams full visibility into API executions with centralized reports and smart analytics, helping stakeholders make well-informed decisions and improve productivity across the QA cycle.
                    </p>
                </section>

                {/* What I Built (left) + Tech Stack (right) */}
                <div className="flex flex-col md:flex-row gap-12 items-start">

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
                    <div className="shrink-0 w-fit">
                        <h2 className="text-sm font-semibold uppercase tracking-widest text-black mb-5">Tech Stack</h2>
                        <div className="flex flex-col gap-5">
                            {techStack.map(({ category, items }) => (
                                <div key={category}>
                                    <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">{category}</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {items.map((t) => (
                                            <span
                                                key={t}
                                                className="text-sm font-medium px-3 py-1.5 rounded-full border border-gray-300 bg-gray-100 text-gray-700 w-fit"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Features — full width */}
                <section className="mt-14">
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-black mb-6">Features</h2>
                    <div className="space-y-8">
                        {features.map(({ group, tagline, items }) => (
                            <div key={group}>
                                <div className="mb-4">
                                    <h3 className="text-base font-bold text-black">{group}</h3>
                                    <p className="text-sm text-secondary mt-0.5">{tagline}</p>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {items.map(({ title, desc }) => (
                                        <div key={title} className="p-4 rounded-xl border border-gray-200 bg-gray-50">
                                            <p className="text-sm font-semibold text-black mb-1">{title}</p>
                                            <p className="text-xs text-secondary leading-relaxed">{desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </main>
    );
}
