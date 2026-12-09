import { GoArrowUpRight } from "react-icons/go";
import { FaInstagram } from "react-icons/fa6";
import { LuLinkedin } from "react-icons/lu";
import { FiGithub } from "react-icons/fi";
import { AiOutlineMail } from "react-icons/ai";
import cardFront from "../../assets/lanyard/card-front.webp"
import cardBack from "../../assets/lanyard/card-back.webp"
import band from "../../assets/lanyard/band.png"
import { lazy, Suspense } from "react";
import useMediaQuery from "../../hooks/useMediaQuery"
const Lanyard = lazy(() => import("./lanyard/Lanyard"));

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Luis-Baldovino",
    icon: FiGithub,
    external: true
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/luis_manuelb27/",
    icon: FaInstagram,
    external: true
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/luis-m-baldovino-7b106a2ab",
    icon: LuLinkedin,
    external: true
  },
  {
    label: "Enviar correo electrónico",
    href: "mailto:luismanuelbaldovinoperez@gmail.com",
    icon: AiOutlineMail,
    external: false
  }
]

export default function About() {

  const isDesktop = useMediaQuery("(min-width: 64rem)")

  return (
    <section id="home" className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 flex flex-col lg:flex-row lg:items-center justify-center lg:justify-start gap-10">
      {/* Información personal */}
      <div className="relative z-10 flex flex-col lg:w-1/2 gap-4 lg:gap-8">
        <p className="text-xs text-white font-semibold">PORTAFOLIO 2026 / WEB + MÓVIL + ANÁLISIS DE DATOS</p>
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold">Luis Baldovino</h1>
        <p className="text-white">Egresado de Ingeniería de Sistemas, apasionado por el desarrollo de software y el análisis de datos. Tengo experiencia en desarrollo web Frontend y Backend, aplicaciones móviles y proyectos enfocados en el procesamiento y la visualización de datos.</p>

        <div className="flex items-center gap-3">
          <a
            href="#portfolio"
            className="action-link text-surface bg-white"
          >
            VER PROYECTOS
            <GoArrowUpRight aria-hidden="true" className="size-4" />
          </a>

          <a
            href="#contact"
            className="action-link action-link-secondary"
          >
            CONTÁCTAME
            <GoArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-5">
          <p className="text-xs text-white">ENCUÉNTRAME</p>
          {socialLinks.map(({ label, href, icon: Icon, external }) => (
            <a
              key={href}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="social-link">
              <Icon aria-hidden="true" className="size-5" />
            </a>
          ))}
        </div>
      </div>

      {/* carnet interactivo */}
      {isDesktop && (
        <div className="absolute top-0 left-0 w-full h-dvh z-0">
          <Suspense fallback={null}>
            <Lanyard
              frontImage={cardFront}
              backImage={cardBack}
              strapImage={band}
              anchor="right"
              size={0.5}
              strapLength={0.5}
              intro
              interactive
            />
          </Suspense>
        </div>
      )}
    </section>
  )
}