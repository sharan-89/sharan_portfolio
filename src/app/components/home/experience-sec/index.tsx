import Image from "next/image";
import Link from "next/link";
import { getImgPath } from "@/utils/image";

const projectLinks: Record<string, string> = {
    Qwikhire: "/qwikhire",
    TestServ: "/testserv",
    "Remote TV": "/remote-tv",
    ValidProfile: "/validprofile",
};

const ExperienceSec = () => {
    const experiences = [
        {
            year: "Mar 2025 – Present",
            title: "Software Developer",
            company: "iFocus Systec",
            companyInfo: "ifocussystec.com",
            companyLink: "https://www.ifocussystec.com",
            type: "Consultant | Full-time",
            description:
                "Building AI-enabled assessment and API testing products with secure, scalable backend services and real-time React dashboards for monitoring, reporting, and automation.",
            projects: ["Qwikhire", "TestServ", "Remote TV"],
        },
        {
            year: "Mar 2024 – Feb 2025",
            title: "Intern Developer",
            company: "PVH Software Solutions",
            companyInfo: "validprofile.com",
            companyLink: "https://validprofile.com",
            type: "Intern | Full-time",
            description:
                "Developed backend services and AI-powered profile management features for ValidProfile, building secure REST APIs with Java, Spring Boot, and role-based access control while integrating Generative AI for resume optimization, ATS scoring, and workflow automation.",
            projects: ["ValidProfile"],
        },
    ];

    return (
        <section>
            <div className="py-16 md:py-32">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16">
                        <h2>Experience</h2>
                        <p className="text-xl text-primary">( 02 )</p>
                    </div>

                    <div className="space-y-7 md:space-y-12">
                        {experiences.map((exp, index) => (
                            <div
                                key={index}
                                className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 md:gap-4 xl:gap-8 items-start relative"
                            >
                                <div className="">
                                    <h3 className="font-bold mb-2 text-black">{exp.year}</h3>
                                    <h4 className="text-lg font-normal">{exp.title}</h4>
                                </div>

                                <div className="relative">
                                    {index < experiences.length && (
                                        <div
                                            className={`absolute left-0 top-3 w-px ${index < experiences.length - 1 ? "h-40" : "h-30"} bg-softGray`}
                                        ></div>
                                    )}

                                    <div className="no-print absolute left-0 top-0 transform -translate-x-1/2">
                                        <div
                                            className={`no-print w-3.5 h-3.5 rounded-full border-1 bg-white flex items-center justify-center ${index === 0 ? "border-primary" : "border-black"}`}
                                        >
                                            {index === 0 && (
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pl-4 lg:pl-7">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xl text-black font-normal">{exp.company}</span>
                                        </div>
                                        <a
                                            href={exp.companyLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline mb-1"
                                        >
                                            <span>{exp.companyInfo}</span>
                                            <Image
                                                src={getImgPath("/images/icon/right-arrow-icon.svg")}
                                                alt="external-link"
                                                width={14}
                                                height={14}
                                            />
                                        </a>
                                        <p className="text-base font-normal mb-3">{exp.type}</p>

                                        {/* Project Tags */}
                                        <div className="flex flex-wrap gap-2">
                                            {exp.projects.map((proj) => (
                                                <Link
                                                    key={proj}
                                                    href={projectLinks[proj]}
                                                    className="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-full border border-gray-300 bg-gray-100 text-gray-700 hover:bg-primary/15 hover:text-primary hover:border-primary/30 transition-colors duration-200"
                                                >
                                                    {proj}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="pl-8 sm:pl-0">
                                    <p className="leading-relaxed text-base">{exp.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExperienceSec;
