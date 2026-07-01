"use client";

import { ReactNode, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

export type TechStack = {
  category: string;
  items: string[];
};

export type Feature = {
  title: string;
  desc: string;
};

export interface ProjectLayoutProps {
  title: string;
  subtitle: string;
  role: string;
  timeline: string;
  liveLink?: string;
  heroImage: string;
  overview: ReactNode;
  highlights: ReactNode[];
  techStack: TechStack[];
  features: Feature[];
  galleryImages?: string[];
  nextProject: {
    title: string;
    link: string;
    image: string;
  };
}

export default function ProjectLayout({
  title,
  subtitle,
  role,
  timeline,
  liveLink,
  heroImage,
  overview,
  highlights,
  techStack,
  features,
  galleryImages,
  nextProject,
}: ProjectLayoutProps) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "50vh"]);

  return (
    <main className="bg-white min-h-screen">
      {/* Hero Section */}
      <section ref={container} className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center">
        <motion.div style={{ y }} className="absolute inset-0 w-full h-full">
          <Image
            src={heroImage}
            alt={title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-bold text-white mb-6 font-serif tracking-tight"
          >
            {title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-white/90 font-medium max-w-2xl mx-auto"
          >
            {subtitle}
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            
            {/* Left Sidebar (Sticky) */}
            <div className="lg:w-1/3">
              <div className="sticky top-32 space-y-12">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-2">Role</h3>
                  <p className="text-lg font-medium text-black">{role}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-2">Timeline</h3>
                  <p className="text-lg font-medium text-black">{timeline}</p>
                </div>
                
                {liveLink && (
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4">Live Site</h3>
                    <a 
                      href={liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-6 py-3 bg-[#0b48a1] text-white rounded-full font-medium hover:bg-black transition-colors duration-300"
                    >
                      Visit Website ↗
                    </a>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-6">Tech Stack</h3>
                  <div className="space-y-6">
                    {techStack.map((stack) => (
                      <div key={stack.category}>
                        <p className="text-xs font-semibold text-gray-900 mb-3">{stack.category}</p>
                        <div className="flex flex-wrap gap-2">
                          {stack.items.map((item) => (
                            <span key={item} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:w-2/3">
              
              <div className="mb-20">
                <h2 className="text-3xl md:text-4xl font-bold text-black mb-6 font-serif">Overview</h2>
                <div className="text-lg md:text-xl text-gray-600 leading-relaxed font-light">
                  {overview}
                </div>
              </div>

              <div className="mb-20">
                <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 font-serif">What I Built</h2>
                <ul className="space-y-6">
                  {highlights.map((highlight, index) => (
                    <li key={index} className="flex gap-4">
                      <span className="text-[#0b48a1] font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-700 leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 font-serif">Key Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {features.map((feature, index) => (
                    <div key={index} className="p-8 rounded-3xl bg-gray-50 border border-gray-100">
                      <h3 className="text-xl font-bold text-black mb-3">{feature.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Infinite Scroll Gallery */}
      {galleryImages && galleryImages.length > 0 && (
        <section className="py-10 md:py-20 w-full overflow-hidden bg-gray-50 border-t border-b border-gray-100">
          <div className="w-full flex">
            <motion.div
              className="flex gap-4 md:gap-8 pr-4 md:pr-8"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                ease: "linear",
                duration: 25,
                repeat: Infinity,
              }}
              style={{ width: "max-content" }}
            >
              {[...galleryImages, ...galleryImages].map((img, idx) => (
                <div 
                  key={idx} 
                  className="relative w-[280px] h-[200px] md:w-[500px] md:h-[350px] shrink-0 rounded-2xl overflow-hidden shadow-md"
                >
                  <Image 
                    src={img} 
                    alt={`Project screenshot ${idx}`} 
                    fill 
                    className="object-cover" 
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Next Project Footer */}
      <section className="relative h-[60vh] w-full overflow-hidden group block">
        <Link href={nextProject.link}>
          <div className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105">
            <Image
              src={nextProject.image}
              alt={nextProject.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors duration-500" />
          </div>
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
            <span className="text-sm font-semibold uppercase tracking-widest text-white/70 mb-4">Next Project</span>
            <h2 className="text-5xl md:text-7xl font-bold text-white font-serif">{nextProject.title}</h2>
          </div>
        </Link>
      </section>
    </main>
  );
}
