import { Domine, Inter } from "next/font/google";
import "./globals.css";
import { Metadata } from "next";
import LenisScroll from "@/components/lenis";

const inter = Inter({
    variable: "--font-sans",
    subsets: ["latin"],
});

const domine = Domine({
    variable: "--font-domine",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://kabooraenterprise.com"), 
    title: {
        default: "Kaboora Enterprise - Custom Web Development & AI Solutions",
        template: "%s | Kaboora Enterprise",
    },
    description:
        "Custom web platforms and AI automation built for your business. We solve real problems with smart technology—no templates, no delays, just results that scale.",
    keywords: [
        "custom web development",
        "AI automation solutions",
        "business automation",
        "web development agency",
        "AI integration",
        "custom web platforms",
        "workflow automation",
        "system integration",
        "AI-powered web apps",
        "business process automation"
    ],
    appleWebApp: {
        title: "Kaboora Enterprise",
    },
    openGraph: {
        title: "Kaboora Enterprise - Smart Web Solutions & AI Automation",
        description:
            "We build custom web platforms and intelligent automation that save time, cut costs, and scale with your business. Real solutions. Real results.",
        url: "https://kabooraenterprise.com", 
        siteName: "Kaboora Enterprise",
        type: "website",
        images: [
            {
                url: "/og-image.jpg", // Add your Open Graph image
                width: 1200,
                height: 630,
                alt: "Kaboora Enterprise - Custom Web Development & AI Solutions",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Kaboora Enterprise - Smart Web Solutions & AI Automation",
        description:
            "Custom web platforms and AI automation that deliver real business results. No templates. No endless timelines.",
        images: ["/og-image.jpg"], // Same image as Open Graph
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <LenisScroll />
                {children}
            </body>
        </html>
    );
}
