import { useState } from 'react'

const arrowAsset = 'https://www.figma.com/api/mcp/asset/98bb6676-b7fa-4894-9ce4-ef3e297cbfb5.svg'
const heroLaptop = '/home/hero/laptop.png'
const heroPostit = '/home/hero/postit.png'
const heroTag = '/home/hero/tag.png'
const heroTitle = '/home/hero/title.svg'
const heroTopLeft = '/home/hero/top-left-bg.png'
const heroBottomRight = '/home/hero/btm-right-bg.png'
const groupPhoto = '/home/who/who.png'
const aboutTopRight = '/home/about/top-right-bg.png'
const aboutBottomLeft = '/home/about/btm-left-bg.png'
const industryGraphic = '/home/about/industry.png'
const whereGraphic = '/home/where/where.png'
const whereTopLeft = '/home/where/top-left-bg.png'
const whereBottomLeft = '/home/where/btm-left-bg.png'
const offerGraphic = '/home/weoffer/weoffer.png'
const berkeleyLogo = '/berkeley-logo.png'
const logoBlack = '/logo-black.png'
const logoWhite = '/logo-white.png'

function ArrowButton({ children }) {
    return <a className="arrow-button" href="#contact"><span>{children}</span><img src={arrowAsset} alt="" /></a>
}

const tracks = [
    ['if', '{ industry }', 'Building The Next Generation Of Devs & Designers', "In our development initiative, we allow experienced developers to gain hands-on experience working with industry clients. Students will partake in the software engineering lifecycle, leading the design, build, and deployment stages of the client's website."],
    ['elif', '{ bootcamp }', 'Transforming Students Into Professionals', "WDB's Product Bootcamp bridges the gap between classroom-based education and industry-level design and development through real-world projects, best practices, and personalized mentorship."],
    ['else', '{ education }', 'Giving Back To The Community', "We teach UC Berkeley's official full-stack web development decal, provide public resources, and host workshops."],
]

function App() {
    const [openTrack, setOpenTrack] = useState(0)
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <main className="site-shell">
            <header className="site-header">
                <a className="brand" href="#top"><img src={logoWhite} alt="WDB" /></a>
                <nav aria-label="Main navigation" className={menuOpen ? 'is-open' : ''}>
                    <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a><a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#decal" onClick={() => setMenuOpen(false)}>Decal</a><a href="#contact" onClick={() => setMenuOpen(false)}>Work with us</a><a href="#apply" onClick={() => setMenuOpen(false)}>Apply</a>
                </nav>
                <button className={`hamburger ${menuOpen ? 'is-open' : ''}`} aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(o => !o)}>
                    <span></span><span></span><span></span>
                </button>
            </header>
            <section className="hero-section" id="top">
                <img className="hero-background hero-top-left" src={heroTopLeft} alt="" />
                <img className="hero-background hero-bottom-right" src={heroBottomRight} alt="" />
                <img className="hero-laptop" src={heroLaptop} alt="Laptop keyboard collage" />
                <img className="hero-postit" src={heroPostit} alt="" />
                <img className="hero-tag" src={heroTag} alt="" />
                <div className="hero-content"><img className="hero-title" src={heroTitle} alt="Web Development at Berkeley" /><div className="hero-actions"><ArrowButton>Apply Now</ArrowButton><ArrowButton>Work with Us</ArrowButton></div></div>
            </section>

            <section className="who-section ruled-section" id="who">
                <div className="section-content section-grid about-grid">
                    <img className="about-photo" src={groupPhoto} alt="The WDB community" />
                    <div className="section-copy"><h2>Who We Are</h2><p>Web Development at Berkeley is UC Berkeley's premier development and design focused organization, bringing full-stack web development education and hands-on industry development experience to UC Berkeley students.</p><ArrowButton>Learn More</ArrowButton></div>
                </div>
            </section>

            <section className="about-section ruled-section" id="about">
                <img className="section-background about-top-right" src={aboutTopRight} alt="" />
                <img className="section-background about-bottom-left" src={aboutBottomLeft} alt="" />
                <div className="section-content industry-content"><div className="industry-list">
                    {tracks.map(([lead, title, heading, copy], index) => (
                        <button className={`industry-row ${openTrack === index ? 'is-open' : ''}`} key={title} onClick={() => setOpenTrack(index)}>
                            <span className="industry-heading">{lead} {title}<b>→</b></span>
                            {openTrack === index && <span className="industry-copy"><strong>{heading}</strong><small>{copy}</small></span>}
                        </button>
                    ))}
                </div><div className="industry-art"><img src={industryGraphic} alt="Illustrated program pathways" /></div></div>
            </section>

            <section className="work-section ruled-section" id="work">
                <img className="section-background where-top-left" src={whereTopLeft} alt="" />
                <img className="section-background where-bottom-left" src={whereBottomLeft} alt="" />
                <div className="section-content work-content"><div className="work-heading"><h2>Where We Work</h2><p>Students with experience at the world's most influential companies</p></div><img className="logo-wall" src={whereGraphic} alt="Companies where WDB members have worked" /></div>
            </section>

            <section className="weoffer-section ruled-section" id="apply">
                <div className="section-content weoffer-content"><div><h2>We Offer...</h2><p>Software Engineering<br />UI/UX Design<br />& Good Memories :)</p><ArrowButton>Learn More</ArrowButton></div><img src={offerGraphic} alt="WDB community event" /></div>
            </section>

            <footer className="site-footer" id="contact">
                <div className="footer-left"><a href="mailto:hello@webatberkeley.org">Email - Work with Us!</a>
                    <a href="#contact">Instagram</a><a href="#contact">Facebook</a><a href="#contact">LinkedIn</a>
                </div>
                <div className="footer-right"><a href="#about">About Us</a><a href="#services">Services</a><a href="#decal">Decal</a><a href="#contact">Work with Us</a><a href="#apply">Apply</a></div>
                <hr style={{ width: "100%", height: 0, flex: "0 0 100%" }} />
                <div className="footer-logos">
                    <img className="footer-logo" src={logoBlack} alt="WDB" />
                    <div className="footer-affiliation">
                        <img src={berkeleyLogo} alt="University of California, Berkeley" />
                        <small>© 2026 Web Development at Berkeley, All Rights Reserved</small>
                    </div>
                </div>
            </footer>
        </main>
    )
}

export default App