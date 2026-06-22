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
        `font-cormorant text-black text-2xl ${pathname === href ? "underline" : "no-underline"}`;

    return (
        <div className="relative w-[70vw]">
            <img src="/Header.svg" alt="Navigation bar" className="w-full h-auto" />

            <nav className="absolute top-3/7 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-8">

                <div className="flex flex-col items-center gap-4">
                    {leftLinks.map(link => (
                        <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="flex flex-col items-center">
                    <h1 className="font-cormorant text-black text-7xl leading-none tracking-widest m-0">
                        CINEMA
                    </h1>
                    <h1 className="font-cormorant text-black text-4xl leading-none tracking-widest m-0">
                        PICTURE PALACE
                    </h1>
                </div>

                <div className="flex flex-col items-center gap-4">
                    {rightLinks.map(link => (
                        <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                            {link.label}
                        </Link>
                    ))}
                </div>

            </nav>
        </div>
    );
}