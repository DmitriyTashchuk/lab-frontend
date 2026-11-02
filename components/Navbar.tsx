"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    const links = [
        { href: "/", label: "Головна" },
        { href: "/dashboard-temp", label: "Температура" },
        { href: "/dashboard-door", label: "Двері" },
        { href: "/login", label: "Вхід" },
    ];

    return (
        <nav className="bg-paper border-b border-line shadow-sm px-6 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-choco-700">
                Система моніторингу
            </Link>
            <ul className="flex gap-6">
                {links.map((link) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            className={`${pathname === link.href
                                ? "text-choco-800 font-semibold border-b-2 border-choco-600"
                                : "text-choco-600 hover:text-choco-800"
                                } pb-1 transition-all`}
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}