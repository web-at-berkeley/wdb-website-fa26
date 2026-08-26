import { Link } from 'react-router-dom'
import { useState } from 'react'

const logoWhite = '/shared/logo-white.png'

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    return (
        <header className="site-header">
            <Link className="brand" to="/" onClick={closeMenu}>
                <img src={logoWhite} alt="WDB" />
            </Link>

            <nav
                aria-label="Main navigation"
                className={menuOpen ? 'is-open' : ''}
            >
                <Link to="/about" onClick={closeMenu}>
                    About Us
                </Link>

                <Link to="/services" onClick={closeMenu}>
                    Services
                </Link>

                <Link to="https://fullstackdecal.com" onClick={closeMenu}>
                    Decal
                </Link>

                <Link to="/contact" onClick={closeMenu}>
                    Contact
                </Link>

                <Link to="/apply" onClick={closeMenu}>
                    Apply
                </Link>
            </nav>

            {/* hamburger */}
        </header>
    )
}

export default Navbar