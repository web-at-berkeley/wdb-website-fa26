import { Link } from 'react-router-dom'
import { useRef, useState } from 'react'

const logoWhite = '/shared/logo-white.png'

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const menuButton = useRef(null)

    function handleNavigation(event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

        setMenuOpen(false)
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
    }

    function handleMenuKeyDown(event) {
        if (event.key !== 'Escape' || !menuOpen) return

        setMenuOpen(false)
        menuButton.current.focus()
    }

    return (
        <header className="site-header" onKeyDown={handleMenuKeyDown}>
            <Link className="brand" to="/" onClick={handleNavigation}>
                <img src={logoWhite} alt="WDB" />
            </Link>

            <button
                ref={menuButton}
                className={`hamburger${menuOpen ? ' is-open' : ''}`}
                type="button"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="main-navigation"
                onClick={() => setMenuOpen(open => !open)}
            >
                <span aria-hidden="true" />
                <span aria-hidden="true" />
                <span aria-hidden="true" />
            </button>

            <nav
                id="main-navigation"
                aria-label="Main navigation"
                className={menuOpen ? 'is-open' : ''}
            >
                <Link to="/about" onClick={handleNavigation}>
                    About Us
                </Link>

                <Link to="/services" onClick={handleNavigation}>
                    Services
                </Link>

                {/* <a href="https://fullstackdecal.com" target="_blank" rel="noopener noreferrer">
                    Decal
                </a> */}

                <Link to="/contact" onClick={handleNavigation}>
                    Contact
                </Link>

                <Link to="/apply" onClick={handleNavigation}>
                    Apply
                </Link>
            </nav>
        </header>
    )
}

export default Navbar
