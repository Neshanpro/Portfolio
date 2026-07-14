import { useState, useEffect } from "react";
import { navLinks } from "../constants/index.js";

const NavBar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);

        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);

    }, []);

    return (
        <header className={`fixed left-1/2 top-0 z-[100] w-full -translate-x-1/2 px-4 py-4 transition-all duration-300 md:px-10 ${scrolled ? "bg-slate-950/80 backdrop-blur-xl" : "bg-transparent"}`}>
            <div className="page-shell">
                <div className="glass-panel flex items-center justify-between rounded-full px-4 py-3 md:px-6">
                    <a className="text-lg font-semibold text-white transition-transform duration-300 hover:scale-105" href="#hero">
                        Neshan | Cloud Ops
                    </a>

                    <nav className="hidden items-center gap-6 lg:flex">
                        <ul className="flex items-center gap-6">
                            {navLinks.map(({ link, name }) => (
                                <li key={name} className="group">
                                    <a href={link} className="text-sm text-slate-300 transition-colors duration-300 hover:text-white">
                                        {name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <a href="#contact" className="rounded-full border border-cyan-300/30 bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 transition-transform duration-300 hover:-translate-y-0.5">
                        Contact
                    </a>
                </div>
            </div>
        </header >
    )
}

export default NavBar