"use client";

import Image from "next/image";
import { getImgPath } from "@/utils/image";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

import Link from "next/link";

const projects = [
  {
    id: "01",
    year: "2024",
    industry: "E-Commerce",
    type: "Web App",
    title: "ShopEase",
    description: "A comprehensive e-commerce platform with seamless navigation and an optimized checkout experience.",
    image: "/images/work/work-img-5.jpg",
    link: "/shopease"
  },
  {
    id: "02",
    year: "2024",
    industry: "Finance",
    type: "Dashboard",
    title: "FinTrack",
    description: "An intuitive financial dashboard helping users manage their expenses and investments effortlessly.",
    image: "/images/work/work-img-6.jpg",
    link: "/fintrack"
  },
  {
    id: "03",
    year: "2025",
    industry: "Medical",
    type: "Mobile App",
    title: "Healio",
    description: "A patient-centered app with simple navigation and calming visuals focused on healthcare accessibility.",
    image: "/images/work/work-img-1.jpg",
    link: "/healio"
  },
  {
    id: "04",
    year: "2025",
    industry: "Web3",
    type: "Analytics",
    title: "CryptoDash",
    description: "Real-time cryptocurrency portfolio tracking and analytics platform with advanced charting capabilities.",
    image: "/images/work/work-img-3.jpg",
    link: "/cryptodash"
  },
  {
    id: "05",
    year: "2023",
    industry: "Food Tech",
    type: "Delivery Platform",
    title: "FoodieApp",
    description: "On-demand food delivery platform connecting local restaurants with customers through seamless logistics.",
    image: "/images/work/work-img-2.jpg",
    link: "/foodieapp"
  }
];

const Card = ({ project, index, projectsLength, progress, range, targetScale }: any) => {
  const scale = useTransform(progress, range, [1, targetScale]);
  const isLast = index === projectsLength - 1;

  return (
    <div 
      className={`${isLast ? 'relative z-10' : 'sticky'} flex items-start justify-center w-full`}
      style={{
        top: isLast ? 'auto' : `calc(32vh + ${index * 30}px)`,
        marginTop: index === 0 ? "0" : "80vh", 
      }}
    >
      <motion.div
        style={{ scale }}
        className="relative w-full flex flex-col md:flex-row bg-[#f8f7f3] rounded-3xl overflow-hidden shadow-[0_-5px_30px_rgba(0,0,0,0.15)] border border-black/5 origin-top"
      >
        {/* Left Content */}
        <div className="w-full md:w-1/2 p-8 md:p-14 flex flex-col justify-center min-h-[400px]">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-blue-900/20 text-[#0b48a1] font-medium mb-12 md:mb-16 text-sm">
            {project.id}
          </div>
          
          <div className="mb-4">
            <p className="text-sm text-[#0b48a1] font-medium mb-3">
              {project.year} • {project.industry} • {project.type}
            </p>
            <h4 className="text-4xl md:text-5xl text-[#0b48a1] font-serif mb-4">
              {project.title}
            </h4>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-md">
              {project.description}
            </p>
          </div>

          <div className="mt-8 md:mt-12">
            <Link href={project.link} className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-blue-900/20 text-[#0b48a1] text-sm font-semibold hover:bg-[#0b48a1] hover:text-white transition-colors duration-300 uppercase tracking-wide">
              View Case Study
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 p-4 md:p-6 flex items-center justify-center bg-[#f8f7f3] min-h-[300px]">
          <div className="relative w-full h-full min-h-[300px] rounded-2xl overflow-hidden shadow-inner">
            <Image
              src={getImgPath(project.image)}
              alt={project.title}
              fill
              className="object-cover"
            />
            {/* Decorative Elements */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/10">
              <div className="flex gap-2 opacity-80">
                <div className="w-8 h-8 bg-white/90"></div>
                <div className="w-8 h-8 rounded-full bg-white/90"></div>
                <div className="w-8 h-8 rounded-full bg-white/90"></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ProjectsSection = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={container} className="bg-[#0b48a1] relative w-full pb-10 md:pb-20">
      <div className="container mx-auto px-4 relative max-w-5xl">
        {/* Header Section */}
        <div className="sticky top-0 z-20 bg-[#0b48a1] pt-20 pb-8 flex flex-col md:flex-row justify-between items-start md:items-center text-white">
          <h2 className="text-sm md:text-base font-medium tracking-widest uppercase mb-4 md:mb-0">
            Projects
          </h2>
          <h3 className="text-3xl md:text-5xl font-serif max-w-2xl text-left md:text-right leading-tight">
            Designs That Blend Creativity & Functionality
          </h3>
        </div>

        {/* Stacked Cards */}
        <div className="relative w-full pb-[10vh]">
          {projects.map((project, index) => {
            const targetScale = 1 - ((projects.length - index) * 0.05);
            const range = [index * 0.25, 1];

            return (
              <Card
                key={project.id}
                project={project}
                index={index}
                projectsLength={projects.length}
                progress={scrollYProgress}
                range={range}
                targetScale={targetScale}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
