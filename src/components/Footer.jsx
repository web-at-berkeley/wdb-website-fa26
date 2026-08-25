import ArrowButton from './ArrowButton'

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
                        <ArrowButton>Learn More</ArrowButton>
                    </div>

                    <img
                        src={offerGraphic}
                        alt="WDB community event"
                    />
                </div>
            </section>

            <footer className="site-footer" id="contact">
                <div className="footer-left">
                    <a href="mailto:hello@webatberkeley.org">
                        Email - Work with Us!
                    </a>
                    <a href="#contact">Instagram</a>
                    <a href="#contact">Facebook</a>
                    <a href="#contact">LinkedIn</a>
                </div>

                <div className="footer-right">
                    <a href="#about">About Us</a>
                    <a href="#services">Services</a>
                    <a href="#decal">Decal</a>
                    <a href="#contact">Work with Us</a>
                    <a href="#apply">Apply</a>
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