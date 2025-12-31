"use client";

import { Loader2Icon, SparklesIcon, TrendingUpIcon, UploadCloudIcon } from "lucide-react";
import Marquee from "react-fast-marquee";
import { useEffect, useState } from "react";

interface Service {
    label: string;
}

export default function HeroSection() {
    const [prompt, setPrompt] = useState("");
    const [selected, setSelected] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [textIndex, setTextIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);


    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            alert("Service is currently unavailable. Please try again later.");
            setLoading(false);
            setPrompt("");
            setSelected(null);
        }, 10000);
    };

    const placeholders = [
        "portfolio website...",
        "e-commerce store...",
        "business landing page...",
        "personal blog...",
        "startup website...",
    ];


    const services: Service[] = [
        {
            label: "High-Performance Business Websites",
        },
        {
            label: "Custom Web Applications & Dashboards",
        },
        {
            label: "Production-Ready MVPs (≤ 72 Hours)",
        },
        {
            label: "AI Chatbots (Support & Lead Qualification)",
        },
        {
            label: "AI Receptionists & Booking Systems",
        },
        {
            label: "Business Process Automation",
        },
        {
            label: "AI Workflow Automation (n8n-based)",
        },
        {
            label: "Lead Capture & Follow-Up Systems",
        },
        {
            label: "Custom Analytics & Performance Dashboards",
        },
        {
            label: "Ongoing Optimization & AI Scaling",
        },
    ];


    useEffect(() => {
        if (prompt) return;

        const currentWord = placeholders[textIndex];

        if (!deleting && charIndex === currentWord.length) {
            setTimeout(() => setDeleting(true), 2000);
            return;
        }

        if (deleting && charIndex === 0) {
            setDeleting(false);
            setTextIndex((prev) => (prev + 1) % placeholders.length);
            return;
        }

        const timeout = setTimeout(() => {
            setCharIndex((prev) => prev + (deleting ? -1 : 1));
        }, 50);

        return () => clearTimeout(timeout);
    }, [charIndex, deleting, textIndex, prompt]);

    const animatedPlaceholder = placeholders[textIndex].substring(0, charIndex);

    return (
        <section id="home" className="flex flex-col items-center justify-center">
            <div className="flex items-center gap-2 text-gray-500 mt-32">
                <TrendingUpIcon className="size-4.5" />
                <span>Trusted by 500+ founders</span>
            </div>

            <h1 className="text-center text-3xl md:text-[64px]/20 font-semibold max-w-2xl m-2">
                Build smarter. Scale faster.
            </h1>

            <p className="text-center text-base text-gray-500 max-w-md m-6">
                "We build AI-powered web solutions that automate your work and grow your business—without the complexity."
            </p>

            <Marquee gradient speed={30} pauseOnHover className="max-w-2xl w-full mt-3" >
                {services.map((item) => {
                    const isSelected = selected === item.label;

                    return (
                        <button key={item.label}
                            onClick={() => {
                                setSelected(item.label);
                            }}
                            className={`px-4 py-1.5 mx-2 border rounded-full transition
                                ${isSelected
                                    ? "bg-gray-200 text-gray-800 border-gray-300 cursor-not-allowed"
                                    : "text-gray-500 bg-gray-50 border-gray-200 hover:bg-gray-100"
                                }
                            `}
                        >
                            {item.label}
                        </button>
                    );
                })}
            </Marquee>

            <a
                href="https://calendly.com/m-misbahalizada2019/15min"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center bg-linear-to-b from-gray-600 to-gray-800 hover:from-gray-700 hover:to-gray-900 transition px-6 text-base py-3 text-white rounded-full"
            >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#a)" fillRule="evenodd" clipRule="evenodd" fill="#fff"><path d="M8 4a.8.8 0 0 1 .77.58l.866 3.036a4 4 0 0 0 1.018 1.73c.481.48 1.73 1.018 1.73 1.018l3.036.867a.8.8 0 0 1 0 1.538l-3.036.868a4 4 0 0 0-2.748 2.747L8.77 19.42a.8.8 0 0 1-1.538 0l-.867-3.036a4 4 0 0 0-2.748-2.747L.58 12.769a.8.8 0 0 1 0-1.538l3.036-.867a4 4 0 0 0 2.748-2.748L7.23 4.58A.8.8 0 0 1 8 4m8-4a.4.4 0 0 1 .385.29l.433 1.518a2 2 0 0 0 .51.865c.24.24.864.509.864.509l1.518.434a.4.4 0 0 1 0 .769l-1.518.433a2 2 0 0 0-1.374 1.374l-.433 1.518a.4.4 0 0 1-.77 0l-.433-1.518a2 2 0 0 0-1.374-1.374l-1.518-.433a.4.4 0 0 1 0-.77l1.518-.433a2 2 0 0 0 1.374-1.374L15.615.29A.4.4 0 0 1 16 0" /></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h20v20H0z" /></clipPath></defs></svg>
                <span className="ml-2">
                    Book a Free Discovery Call
                </span>
            </a>
        </section>
    );
}
