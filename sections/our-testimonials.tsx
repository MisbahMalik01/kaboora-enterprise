import { StarIcon } from "lucide-react";
import Marquee from "react-fast-marquee";

interface Testimonial {
    review: string;
    name: string;
    date: string;
    rating: number;
    image: string;
}

export default function OurTestimonials() {
    const data: Testimonial[] = [
        {
            review: "We were spending 20+ hours a week on manual data entry and customer follow-ups. The automation system they built cut that down to less than 2 hours. Our team can finally focus on actual growth instead of administrative busywork.",
            name: "Sarah Chen",
            date: "15 Dec 2024",
            rating: 5,
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200"
        },
        {
            review: "I was skeptical about the investment, but within 4 months we'd already saved more in labor costs than we spent on the entire project. The chatbot alone handles 70% of our customer inquiries without any human intervention.",
            name: "Michael Rodriguez",
            date: "8 Dec 2024",
            rating: 5,
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200"
        },
        {
            review: "Other agencies promised the moon but disappeared after the kickoff call. These guys delivered weekly updates, hit every milestone on time, and actually listened to our feedback. We launched in 6 weeks instead of the 4 months we were quoted elsewhere.",
            name: "Jennifer Park",
            date: "22 Nov 2024",
            rating: 5,
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200"
        },
        {
            review: "We had 5 different tools that didn't talk to each other—our CRM, scheduling system, payment processor, email platform, and internal database. They connected everything into one seamless workflow. Game changer for our operations.",
            name: "David Thompson",
            date: "5 Nov 2024",
            rating: 5,
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200"
        },
        {
            review: "I'm not a tech person at all, and I was worried I wouldn't understand what was happening. They explained everything in plain English, showed me progress every step of the way, and trained my team so well that we haven't needed support in months.",
            name: "Lisa Anderson",
            date: "18 Oct 2024",
            rating: 5,
            image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=200"
        },
        {
            review: "We were growing fast but our systems couldn't keep up. Manual processes were breaking left and right. They built us an AI-powered client portal that scales with us—we've doubled our client base without adding more staff.",
            name: "Robert Kim",
            date: "2 Oct 2024",
            rating: 5,
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200"
        },
        {
            review: "Our competitors are still doing everything manually while we're automating quotes, proposals, and follow-ups. We're closing deals 3x faster and our team actually has work-life balance now. Best business investment we've made.",
            name: "Amanda Foster",
            date: "14 Sep 2024",
            rating: 5,
            image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200"
        },
        {
            review: "We tried to build this in-house with freelancers and it was a disaster. These folks came in, understood our mess, and rebuilt everything from scratch. They didn't just code—they actually solved our business problems.",
            name: "Marcus Johnson",
            date: "27 Aug 2024",
            rating: 5,
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200"
        },
        {
            review: "What impressed me most wasn't just the initial build—it's that they stuck around. They optimize our systems quarterly, add new features as we need them, and respond to issues same-day. Feels like having an in-house dev team without the overhead.",
            name: "Emily Wright",
            date: "11 Aug 2024",
            rating: 5,
            image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?q=80&w=200"
        },
        {
            review: "Before: 35 hours/week on reporting and data analysis. After: 4 hours/week with better insights. Our dashboard pulls from 8 different sources automatically and flags issues before they become problems. The ROI is insane.",
            name: "Chris Martinez",
            date: "24 Jul 2024",
            rating: 5,
            image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200"
        },
    ];

    return (
        <section className="flex flex-col items-center justify-between max-w-6xl mx-auto mt-32 px-4">
            <h3 className="font-domine text-3xl">What Our Clients Say</h3>
            <p className="mt-4 text-sm/6 text-gray-500 max-w-md text-center">
                We've helped dozens of businesses automate their workflows and scale faster. Here's what they have to say about working with us.
            </p>

            <Marquee pauseOnHover className="mt-16" gradient speed={30}>
                {data.map((item, index) => (
                    <TestimonialCard key={index} item={item} />
                ))}
            </Marquee>
            <Marquee pauseOnHover className="mt-6" direction="right" gradient speed={30}>
                {data.map((item, index) => (
                    <TestimonialCard key={index} item={item} />
                ))}
            </Marquee>
        </section>
    );
}

function TestimonialCard({ item }: { item: Testimonial }) {
    return (
        <div className="w-full max-w-88 mx-2 space-y-4 rounded-md border border-gray-200 bg-white p-3 text-gray-500">
            <div className="flex items-center justify-between">
                <div className="flex gap-1">
                    {[...Array(item.rating)].map((_, index) => (
                        <StarIcon
                            key={index}
                            className="size-4 fill-gray-800 text-gray-800"
                        />
                    ))}
                </div>
                <p>{item.date}</p>
            </div>

            <p>“{item.review}”</p>

            <div className="flex items-center gap-2 pt-3">
                <img
                    className="size-8 rounded-full"
                    width={40}
                    height={40}
                    src={item.image}
                    alt={item.name}
                />
                <p className="font-medium text-gray-800">{item.name}</p>
            </div>
        </div>
    );
}
