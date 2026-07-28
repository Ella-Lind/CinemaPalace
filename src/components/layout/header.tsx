"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const leftLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
];

const rightLinks = [
    { href: "/menu", label: "Menu" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const pathname = usePathname();

    const linkClass = (href: string) =>
        `font-cormorant text-black text-[clamp(1rem,2vw,3rem)] ${pathname === href ? "underline" : "no-underline"} margin: 0`;

    return (
        <header className="relative w-[70vw]">
            <img src="/Header.svg" alt="Navigation bar" className="w-full h-auto" />

            <nav className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-8">

                <div className="flex flex-col items-center gap-[clamp(3px,0.5vw,4rem)]">
                    {leftLinks.map(link => (
                        <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="flex flex-col items-center w-auto">
                    <h1 className="font-cormorant text-black text-[clamp(1rem,3.5vw,5rem)] leading-none tracking-widest m-0">
                        CINEMA
                    </h1>
                    <h1 className="font-cormorant text-black text-[clamp(1rem,2vw,4rem)] leading-none tracking-widest m-0 whitespace-nowrap">
                        PICTURE PALACE
                    </h1>
                </div>

                <div className="flex flex-col items-top gap-[clamp(3px,0.5vw,4rem)]">
                    {rightLinks.map(link => (
                        <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                            {link.label}
                        </Link>
                    ))}
                </div>

            </nav>
        </header>
    );
}