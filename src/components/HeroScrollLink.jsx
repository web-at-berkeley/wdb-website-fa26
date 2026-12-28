function HeroScrollLink({ href, children }) {
    return (
        <a className="hero-scroll-link" href={href}>
            {children} <span aria-hidden="true">↓</span>
        </a>
    )
}

export default HeroScrollLink
