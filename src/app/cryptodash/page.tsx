import type { Metadata } from "next";
import ProjectLayout from "../components/projects/project-layout";

export const metadata: Metadata = {
    title: "CryptoDash | Sharan M Neeli",
    description: "A real-time Web3 analytics platform built by Sharan M Neeli.",
};

const techStack = [
    { category: "Frontend", items: ["Next.js", "Tailwind CSS", "Framer Motion"] },
    { category: "Web3", items: ["Ethers.js", "Wagmi", "WalletConnect"] },
    { category: "Backend", items: ["Node.js", "GraphQL", "Redis"] },
];

const features = [
    { title: "Portfolio Tracking", desc: "Connect multiple wallets to view consolidated token balances and historical performance." },
    { title: "Real-time Charts", desc: "Live price action and candlestick charts powered by TradingView integration." },
    { title: "Smart Contract Interactions", desc: "Directly swap tokens or stake assets from within the dashboard." },
    { title: "Market Alerts", desc: "Customizable push notifications for price drops, gas fees, and network congestion." },
];

const highlights = [
    "Integrated Wagmi and WalletConnect to support authentication via 100+ different crypto wallets.",
    "Built a high-performance GraphQL API to aggregate data from multiple blockchain indexing services.",
    "Designed complex data visualizations for portfolio distribution and profit/loss metrics.",
    "Implemented Redis caching to ensure sub-second load times for live market data."
];

export default function CryptoDashPage() {
    return (
        <ProjectLayout
            title="CryptoDash"
            subtitle="Web3 Portfolio & Analytics Dashboard"
            role="Frontend Developer"
            timeline="2025 · Conceptual Project"
            heroImage="/images/work/work-img-3.jpg"
            overview={
                <p>
                    CryptoDash bridges the gap between complex blockchain data and retail investors. It serves as a unified command center for Web3 enthusiasts to track their portfolios across multiple chains, analyze market trends in real-time, and execute smart contract transactions without leaving the platform. The dark-themed, data-dense UI was meticulously designed to present vast amounts of information clearly without overwhelming the user.
                </p>
            }
            highlights={highlights}
            techStack={techStack}
            features={features}
            galleryImages={[
                "/images/work/work-img-3.jpg",
                "/images/work/work-img-1.jpg",
                "/images/work/work-img-5.jpg",
                "/images/work/work-img-6.jpg",
                "/images/work/work-img-2.jpg"
            ]}
            nextProject={{
                title: "FoodieApp",
                link: "/foodieapp",
                image: "/images/work/work-img-2.jpg"
            }}
        />
    );
}
