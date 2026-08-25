import { useState } from 'react'
import logoWhite from '/shared/logo-white.png'

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    return (
        <header className="site-header">
            <a className="brand" href="#top">
                <img src={logoWhite} alt="WDB" />
            </a>

            <nav
                aria-label="Main navigation"
                className={menuOpen ? 'is-open' : ''}
            >
                <a href="#about" onClick={closeMenu}>About Us</a>
                <a href="#services" onClick={closeMenu}>Services</a>
                <a href="#decal" onClick={closeMenu}>Decal</a>
                <a href="#contact" onClick={closeMenu}>Work with Us</a>
                <a href="#apply" onClick={closeMenu}>Apply</a>
            </nav>

            <button
                className={`hamburger ${menuOpen ? 'is-open' : ''}`}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(open => !open)}
            >
                <span />
                <span />
                <span />
            </button>
        </header>
    )
}