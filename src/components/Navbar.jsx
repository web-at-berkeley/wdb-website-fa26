import { Link } from 'react-router-dom'
import { useState } from 'react'

const logoWhite = '/shared/logo-white.png'

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    function handleNavigation(event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

        setMenuOpen(false)
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
    }

    return (
        <header className="site-header">
            <Link className="brand" to="/" onClick={handleNavigation}>
                <img src={logoWhite} alt="WDB" />
            </Link>

            <nav
                aria-label="Main navigation"
                className={menuOpen ? 'is-open' : ''}
            >
                <Link to="/about" onClick={handleNavigation}>
                    About Us
                </Link>

                <Link to="/services" onClick={handleNavigation}>
                    Services
                </Link>

                {/* <Link to="https://fullstackdecal.com" onClick={handleNavigation}>
                    Decal
                </Link> */}

                <Link to="/contact" onClick={handleNavigation}>
                    Contact
                </Link>

                <Link to="/apply" onClick={handleNavigation}>
                    Apply
                </Link>
            </nav>

            {/* hamburger */}
        </header>
    )
}

export default Navbar
