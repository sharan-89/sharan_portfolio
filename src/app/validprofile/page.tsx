import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
    title: "ValidProfile | Sharan M Neeli",
    description: "AI-powered profile management and career optimization platform built by Sharan M Neeli at PVH Software Solutions.",
};

const techStack = [
    { category: "Backend", items: ["Java", "Spring Boot", "Spring Security", "REST APIs"], grid: true },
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

const highlights: ReactNode[] = [
    <>Developed backend services and {k("REST APIs")} using {k("Java")}, {k("Spring Boot")}, {k("Spring Security")}, {k("MySQL")}, and {k("MongoDB")}</>,
    <>Implemented secure authentication and authorization using {k("JWT")}, {k("Refresh Tokens")}, {k("CSRF Protection")}, and {k("Role-Based Access Control (RBAC)")}</>,
    <>Designed scalable user management modules and role-based access systems for multiple user types</>,
    <>Integrated {k("Generative AI")} capabilities to enhance profile management and workflow automation</>,
    <>Built an AI-powered resume optimization platform with {k("ATS scoring")}, job description matching, and resume tailoring features</>,
    <>Developed browser extensions to streamline candidate profile management and productivity workflows</>,
    <>Managed deployments on {k("DigitalOcean")} and implemented {k("GitHub Actions")} CI/CD pipelines for automated releases</>,
    <>Collaborated on feature development, debugging, testing, code reviews, and production support activities</>,
];

export default function ValidProfilePage() {
    return (
        <main className="min-h-screen bg-white pt-32 pb-20">
            <div className="container mx-auto px-4 max-w-5xl">

                {/* Header */}
                <div className="border-b border-black/10 pb-8 mb-10">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <div className="flex items-end gap-3 mb-2">
                                <h1 className="text-5xl md:text-6xl font-bold text-black">ValidProfile</h1>
                                <a
                                    href="https://validprofile.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-400 bg-blue-50 text-blue-500 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-colors duration-200 whitespace-nowrap mb-5"
                                >
                                    validprofile.com ↗
                                </a>
                            </div>
                            <p className="text-lg text-primary font-medium">AI-Powered Profile Management & Career Optimization</p>
                        </div>
                        <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
                            <span className="text-sm bg-primary/10 text-primary px-4 py-1.5 rounded-full font-medium whitespace-nowrap">
                                Intern Developer
                            </span>
                            <span className="text-sm text-secondary whitespace-nowrap">Mar 2024 – Feb 2025 · PVH Software Solutions</span>
                        </div>
                    </div>
                </div>

                {/* Overview — full width */}
                <section className="mb-10">
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-black mb-4">Overview</h2>
                    <p className="text-base text-secondary leading-relaxed">
                        ValidProfile is an AI-powered profile management and career optimization platform built to help professionals manage their profiles, optimize resumes, and improve job application outcomes. The platform combines secure backend services with Generative AI to deliver ATS scoring, job description matching, resume tailoring, and workflow automation. Role-based access control supports multiple user types, while browser extensions streamline day-to-day profile management. Deployments run on DigitalOcean with GitHub Actions CI/CD pipelines for reliable, automated releases.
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
