"use client";

import { useEffect, useRef, useState } from "react";

type Step = {
    title: string;
    description: string;
};

const leftSteps: Step[] = [
    {
        title: "Get Your Custom Plan",
        description:
            "We map out exactly what we'll build, how it integrates with your existing systems, and what results you can expect. You'll see the full roadmap with clear milestones and timelines before we write a single line of code.",
    },
    {
        title: "Go Live with Confidence",
        description:
            "Performance Optimization is applied automatically to improve speed, structure, and responsiveness, so your website is fast, stable, and ready to publish across all devices.",
    },
];

const rightSteps: Step[] = [
    {
        title: "Share Your Challenge",
        description:
            "Tell us what's slowing your business down—whether it's manual processes, disconnected tools, or growing pains. We'll identify where AI and automation can make the biggest impact on your operations.",
    },
    {
        title: "Watch It Come to Life",
        description:
            "We build your solution in phases so you see progress every week, not months later. Test each feature as we go, provide feedback, and ensure everything works exactly how your team needs it to.",
    },
];

export default function BuildProcess() {
    const segmentRefs = useRef<HTMLDivElement[]>([]);
    const [progress, setProgress] = useState<number[]>([0, 0, 0]);


    useEffect(() => {
        const handleScroll = () => {
            const updated = segmentRefs.current.map((el) => {
                if (!el) return 0;

                const rect = el.getBoundingClientRect();
                const windowHeight = window.innerHeight;

                const start = windowHeight * 0.6;
                const end = windowHeight * 0.2;

                let percent = (start - rect.top) / (start - end);

                percent = Math.min(Math.max(percent, 0), 1);

                return percent;
            });

            setProgress(updated);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section id="process" className="flex flex-col items-center mt-32">
            <p className="font-domine">How It Works</p>

            <h3 className="text-3xl max-w-sm text-gray-500 text-center mt-5">
                Clear process. Real results. No endless meetings.
            </h3>

            <div className="flex flex-col md:flex-row mt-20 md:mt-32">
                <div>
                    {leftSteps.map((step, index) => (
                        <div key={index} className="max-w-lg h-60 md:mt-60">
                            <h3 className="text-xl underline font-domine">{step.title}</h3>
                            <p className="mt-6 text-gray-500 text-sm/6">{step.description}</p>
                        </div>
                    ))}
                </div>

                <div className="hidden md:flex flex-col items-center">
                    <div className="size-4 bg-gray-800" />

                    {[0, 1, 2].map((i) => (
                        <div key={i} className="flex flex-col items-center">
                            <div ref={(el) => { if (el) segmentRefs.current[i] = el; }} data-index={i} className="relative w-0.5 mx-10 h-60 bg-gray-300 overflow-hidden" >
                                <div style={{ height: `${progress[i] * 100}%` }} className="absolute top-0 left-0 w-full bg-gray-800" />
                            </div>
                            <div className={`size-4 ${progress[i] > 0.95 ? "bg-gray-800" : "bg-gray-300"}`} />
                        </div>
                    ))}
                </div>

                <div>
                    {rightSteps.map((step, index) => (
                        <div key={index} className={`max-w-lg h-60 ${index === 0 ? "" : "md:mt-60"}`} >
                            <h3 className="text-xl underline font-domine">{step.title}</h3>
                            <p className="mt-6 text-gray-500 text-sm/6">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}