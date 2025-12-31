'use client';
import { MenuIcon, XIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface NavLink {
    name: string;
    href: string;
}

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [showNavbar, setShowNavbar] = useState(true);
    const lastScrollY = useRef(0);

    const navLinks: NavLink[] = [
        { name: "Home", href: "/#home" },
        { name: "Features", href: "/#features" },
        { name: "Process", href: "/#process" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const currentScroll = window.scrollY;

            if (currentScroll > lastScrollY.current && currentScroll > 80) {
                setShowNavbar(false);
            } else {
                setShowNavbar(true);
            }

            lastScrollY.current = currentScroll;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav className={`fixed top-0 left-0 w-full z-40 bg-white/60 backdrop-blur-md transition-transform duration-400 ${showNavbar ? "translate-y-0" : "-translate-y-full"}`}>
                <div className="flex items-center justify-between px-4 py-4 md:grid md:grid-cols-3 md:items-center md:px-16 lg:px-24 xl:px-32 border-b border-gray-200">
                    <a href="https://prebuiltui.com?utm_source=prompt2app" className="justify-self-start">
                        <Image src="/assets/logo.svg" alt="Logo" width={68} height={26} className="h-7 w-auto" />
                    </a>

                    <div className="hidden md:flex items-center justify-center gap-8 text-gray-600">
                        {navLinks.map((link) => (
                            <Link key={link.name} href={link.href} className="hover:text-gray-800">
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center justify-end gap-2">
                        <Link
                            href="https://calendly.com/m-misbahalizada2019/15min"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-linear-to-b from-gray-600 to-gray-800 hover:from-gray-700 hover:to-gray-900 transition px-5 py-2 text-white rounded-lg"
                        >
                            Book Your Free Call
                        </Link>
                    </div>

                    <button
                        onClick={() => setIsOpen(true)}
                        className="transition active:scale-90 md:hidden"
                    >
                        <MenuIcon className="size-6.5" />
                    </button>
                </div>
            </nav>

            <div className={`flex flex-col items-center justify-center gap-6 text-lg font-medium fixed inset-0 bg-white/40 backdrop-blur-md z-50 transition-all duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
                {navLinks.map((link) => (
                    <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)}>
                        {link.name}
                    </Link>
                ))}

                <Link
                    href="https://calendly.com/m-misbahalizada2019/15min"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="bg-linear-to-b from-gray-600 to-gray-800 px-5 py-2 text-white rounded-lg"
                >
                    Book Your Free Call
                </Link>

                <button
                    onClick={() => setIsOpen(false)}
                    className="rounded-md bg-linear-to-b from-gray-600 to-gray-800 p-2 text-white ring-white active:ring-2"
                >
                    <XIcon />
                </button>
            </div>
            <div className="h-18" />
        </>
    );
}
