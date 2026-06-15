"use client";

import { useState } from "react";
import Link from "next/link";

const leftLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
];

const rightLinks = [
    { href: "/menu", label: "Menu" },
    { href: "/contact", label: "Contact" },
];

const navStyle = { color: "#000000)", font: "--font-logo", fontSize: "2rem", letterSpacing: "0.2rem"}

export default function Header() {
    const [currentPage, setCurrentPage] = useState(false);

    return (
        <div style={{ position: "relative", justifyContent: "center", width: "70vw", }}>
            <img
                src="/Header.svg"
                alt="Header"
                style={{ width: "70vw", height: "auto" }}
            />
            <nav style={{
                position: "absolute",
                top: "45%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                display: "flex",
                alignItems: "center",
                gap: "2rem",
            }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                    {leftLinks.map(link => (
                        <Link key={link.href} href={link.href} style={navStyle}>{link.label}</Link>
                    ))}
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: "1"}}>
                    <h1 style={{ color: "#000000", font: "--font-logo", fontSize: "4rem",  letterSpacing: "0.4rem" }}>
                        CINEMA
                    </h1>
                    <h1 style={{ color: "#000000", font: "--font-logo", fontSize: "2.5rem" }}>
                        PICTURE PALACE
                    </h1>
                </div>


                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                    {rightLinks.map(link => (
                        <Link key={link.href} href={link.href} style={navStyle}>{link.label}</Link>
                    ))}
                </div>
            </nav>
        </div>
    );
}