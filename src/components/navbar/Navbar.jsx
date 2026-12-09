import { useState } from "react";
import NavLink from "./NavLink";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Portafolio", href: "#portfolio" },
    { label: "Contacto", href: "#contact" },
    { label: "Experiencia", href: "#experience" }
];

export default function Navbar() {

    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("#home")

    const toggleMenu = () => {
        setIsOpen(prev => !prev);
    }

    const closeMenu = () => {
        setIsOpen(false);
    }

    const handleNavClick = (href) => {
        setActiveSection(href);
        closeMenu();
    }

    return (
        <nav className="relative z-20 p-4 font-mono text-sm text-white">

            {/*hamburger-btn*/}
            <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={isOpen}
                aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                className="relative z-50 size-11 flex flex-col justify-center items-center gap-1.5 cursor-pointer md:hidden">
                <span className={`hamburger-line transition-transform ${isOpen ? "translate-y-2.5 rotate-45" : ""}`}></span>
                <span className={`hamburger-line transition-opacity ${isOpen ? "opacity-0" : "opacity-100"}`}></span>
                <span className={`hamburger-line transition-transform ${isOpen ? "-translate-y-2.5 -rotate-45" : ""}`}></span>
            </button>

            {isOpen && (
                <>
                    {/*Overlay*/}
                    <button
                        type="button"
                        onClick={closeMenu}
                        aria-label="Cerrar menú"
                        className="fixed z-30 inset-0 bg-black/20 md:hidden">
                    </button>

                    {/*Sidebar*/}
                    <div className="bg-surface fixed z-40 top-0 left-0 w-64 h-dvh pt-20 px-6 pb-6 overflow-y-auto md:hidden">
                        <ul className="flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <NavLink
                                        href={link.href}
                                        label={link.label}
                                        isActive={activeSection === link.href}
                                        onClick={() => handleNavClick(link.href)} />
                                </li>
                            ))}
                        </ul>
                    </div>
                </>
            )}

            <div className="hidden md:flex items-center justify-between py-3 px-5 rounded-full border border-white/10 bg-surface max-w-7xl mx-auto">
                <span>LuisDev.</span>
                <ul className="flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <NavLink
                                href={link.href}
                                label={link.label}
                                isActive={activeSection === link.href}
                                onClick={() => handleNavClick(link.href)} />
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}