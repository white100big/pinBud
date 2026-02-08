"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
    { name: "Origin", href: "#origin" },
    { name: "Extraction", href: "#extraction" },
    { name: "Clarity", href: "#clarity" },
    { name: "Shop", href: "#shop" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-4 glass shadow-2xl" : "py-6 bg-transparent"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-2">
                    <span className="text-2xl font-bold tracking-tighter text-white">
                        SOL<span className="text-accent-pine">.</span>
                    </span>
                </Link>

                <div className="hidden md:flex items-center space-x-12">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-white/70 hover:text-accent-pine transition-colors tracking-widest uppercase italic"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <button className="px-6 py-2 rounded-full glass border border-accent-pine/30 text-accent-pine text-sm font-bold tracking-widest uppercase hover:glow-border transition-all duration-300">
                    Refresh Now
                </button>
            </div>
        </motion.nav>
    );
}
