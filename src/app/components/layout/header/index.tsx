"use client";

import { useState } from "react";
import { getImgPath } from "@/utils/image";
import Logo from "../logo";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";


const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    
    // If it's not the homepage, we treat it as a project page
    const isProjectPage = pathname !== "/";

    const handleDownloadPDF = () => {
        const link = document.createElement("a");
        link.href = getImgPath("/SharanMNeeli.pdf");
        link.download = "SharanMNeeli.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setIsOpen(false);
    };

    if (isProjectPage) {
        return (
            <header className="fixed bottom-6 right-6 sm:bottom-10 sm:right-10 z-[9999] flex flex-col items-end gap-3">
                <AnimatePresence>
                    {isOpen && (
                        <motion.button
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            onClick={handleDownloadPDF}
                            className="relative overflow-hidden cursor-pointer w-fit py-3 px-6 border border-primary rounded-full group bg-primary hover:bg-black transition-colors duration-300 shadow-xl"
                        >
                            <span className="relative z-10 text-sm sm:text-base font-medium text-white group-hover:text-white transition-colors duration-300 whitespace-nowrap">
                                Download PDF Resume
                            </span>
                        </motion.button>
                    )}
                </AnimatePresence>

                <button 
                    onClick={() => setIsOpen(!isOpen)}
                    className="hover:scale-105 transition-transform duration-300 flex items-center justify-center cursor-pointer"
                >
                    <div className="shrink-0 scale-90">
                        <Logo disableLink />
                    </div>
                </button>
            </header>
        );
    }

    return (
        <header className="navbar top-0 left-0 z-[999] w-full absolute">
            <div className="container">
                <nav className="py-7">
                    <div className="flex items-center gap-4 sm:gap-8">
                        <div>
                            <Logo />
                        </div>
                        <button
                            onClick={handleDownloadPDF}
                            className="relative overflow-hidden cursor-pointer w-fit py-2 sm:py-3 md:py-5 px-4 sm:px-5 md:px-7 border border-primary rounded-full group"
                        >
                            <span className="relative z-10 text-xl font-medium text-black group-hover:text-white transition-colors duration-300">
                                Download PDF Resume
                            </span>
                        </button>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
