
import { contactEmailHref } from '../contactEmail.js'
import NewTabLink from './NewTabLink.jsx'
import StickerPhoto from './StickerPhoto.jsx'

const offerGraphic = '/shared/weoffer.png'
const berkeleyLogo = '/shared/berkeley-logo.png'
const logoBlack = '/shared/logo-black.png'

export default function Footer() {
    return (
        <>
            <section className="weoffer-section ruled-section" id="apply">
                <div className="section-content weoffer-content">
                    <div>
                        <h2>We Offer...</h2>
                        <p>
                            Software Engineering
                            <br />
                            UI/UX Design
                            <br />
                            & Good Memories :)
                        </p>
                    </div>

                    <StickerPhoto
                        className="weoffer-photo"
                        src={offerGraphic}
                        alt="WDB community event"
                    />
                </div>
            </section>

            <footer className="site-footer" id="contact">
                <div className="footer-left">
                    <a href={contactEmailHref}>
                        Email - Work with Us!
                    </a>
                    <NewTabLink href="https://www.instagram.com/webatberkeley/">Instagram</NewTabLink>
                    <NewTabLink href="https://linktr.ee/webdevatberkeley">Linktree</NewTabLink>
                    <NewTabLink href="https://www.linkedin.com/company/web-dev-at-berkeley/">LinkedIn</NewTabLink>
                </div>

                <div className="footer-right">
                    <a href="/about">About Us</a>
                    <a href="/services">Services</a>
                    <a href="/contact">Work with Us</a>
                    <a href="/apply">Apply</a>
                </div>

                <hr style={{ width: '100%', height: 0, flex: '0 0 100%' }} />

                <div className="footer-logos">
                    <img
                        className="footer-logo"
                        src={logoBlack}
                        alt="WDB"
                    />

                    <div className="footer-affiliation">
                        <img
                            src={berkeleyLogo}
                            alt="University of California, Berkeley"
                        />
                        <small>
                            © 2026 Web Development at Berkeley, All Rights Reserved
                        </small>
                    </div>
                </div>
            </footer>
        </>
    )
}
