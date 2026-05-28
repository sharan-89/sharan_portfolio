import type { Metadata } from "next";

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
        <main className="min-h-screen bg-white pt-32 pb-20">
            <div className="container mx-auto px-4 max-w-5xl">

                {/* Header */}
                <div className="border-b border-black/10 pb-8 mb-10">
                    <div className="flex items-center justify-between gap-6">
                        <div>
                            <h1 className="text-5xl md:text-6xl font-bold text-black mb-2">Remote TV</h1>
                            <p className="text-lg text-primary font-medium">Smart Remote Control Management Platform</p>
                        </div>
                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                            <span className="text-sm bg-primary/10 text-primary px-4 py-1.5 rounded-full font-medium whitespace-nowrap">
                                Full Stack Developer
                            </span>
                            <span className="text-sm text-secondary whitespace-nowrap">2025 · iFocus Systec</span>
                        </div>
                    </div>
                </div>

                {/* Body: 2-column */}
                <div className="flex flex-col md:flex-row gap-12 items-start">

                    {/* Left: Overview + What I Built */}
                    <div className="flex-1 min-w-0">
                        <section className="mb-10">
                            <h2 className="text-sm font-semibold uppercase tracking-widest text-black mb-4">Overview</h2>
                            <p className="text-base text-secondary leading-relaxed">
                                Remote TV is a platform designed to manage and control TV/display devices remotely — enabling
                                content scheduling, device monitoring, and remote operations through a clean web dashboard.
                                Built for reliability and real-time control across multiple devices.
                            </p>
                        </section>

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
            </div>
        </main>
    );
}
