import { useState } from "react";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Portafolio", href: "#portfolio" },
    { label: "Contacto", href: "#contact" },
    { label: "Experiencia", href: "#experience" }
];

export default function Navbar() {

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(prev => !prev);
    }

    const closeMenu = () => {
        setIsOpen(false);
    }

    return (
        <nav className="p-4">
            <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={isOpen}
                aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                className="relative z-50 size-11 flex flex-col justify-center items-center gap-1.5 cursor-pointer">
                <span className={`hamburger-line transition-transform ${isOpen ? "translate-y-2.5 rotate-45" : ""}`}></span>
                <span className={`hamburger-line transition-opacity ${isOpen ? "opacity-0" : "opacity-100"}`}></span>
                <span className={`hamburger-line transition-transform ${isOpen ? "-translate-y-2.5 -rotate-45" : ""}`}></span>
            </button>

            {isOpen && (
                <>
                    <button
                        type="button"
                        onClick={closeMenu}
                        aria-label="Cerrar menú"
                        className="fixed z-30 inset-0 bg-black/30">

                    </button>

                    <div className="bg-sidebar fixed z-40 top-0 left-0 w-64 h-dvh pt-20 px-6 pb-6 overflow-y-auto">
                        <ul className="flex flex-col gap-6 text-white text-lg">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} onClick={closeMenu}>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </>

            )}
        </nav>
    )
}