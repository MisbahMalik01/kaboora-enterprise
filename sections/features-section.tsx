import { Code2Icon, PlugZapIcon, WorkflowIcon } from "lucide-react";

interface Feature {
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    title: string;
    description: string;
}

export default function FeaturesSection() {

    const features: Feature[] = [
        {
            icon: Code2Icon,
            title: "Custom Web Solutions",
            description: "Build scalable, intelligent web applications tailored to your business—no cookie-cutter templates.",
        },
        {
            icon: WorkflowIcon,
            title: "AI Workflow Automation",
            description: "Automate repetitive tasks and streamline operations so your team can focus on growth, not busywork.",
        },
        {
            icon: PlugZapIcon,
            title: "Integration & Optimization",
            description: "Connect your tools, clean your data, and create systems that actually work together seamlessly.",
        },
    ];
    return (
        <section id="features" className="flex flex-col items-center mt-32">
            <p className="font-domine">What We Offer</p>

            <h3 className="text-3xl max-w-sm text-gray-500 text-center mt-5">
                Smart solutions. Real impact. No fluff.
            </h3>

            <div className="grid border mt-20 rounded-lg max-w-6xl mx-auto border-gray-200/70 grid-cols-1 divide-y divide-gray-200/70 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                {features.map((item, index) => (
                    <div key={index} className="flex flex-col items-start gap-4 hover:bg-gray-50 transition duration-300 p-8 pb-14">
                        <div className="flex items-center gap-2 text-gray-500">
                            <item.icon className="size-5" />
                            <h2 className="font-medium text-base">{item.title}</h2>
                        </div>
                        <p className="text-gray-500 text-sm/6 max-w-72">{item.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}