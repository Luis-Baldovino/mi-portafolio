export default function NavLink({ href, label, isActive, onClick }) {
    return (
        <a
            href={href}
            onClick={onClick}
            className={`nav-link ${isActive ? "nav-link-active" : ""}`}
            aria-current={isActive ? "location" : undefined}>
            {label}
        </a>
    )
}
