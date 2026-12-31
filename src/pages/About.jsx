import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import HeroScrollLink from '../components/HeroScrollLink.jsx'
import StickerPhoto from '../components/StickerPhoto.jsx'

const heroTopRight = '/about/hero/top-right-bg.png'
const heroBottomLeft = '/about/hero/btm-left-bg.png'
const heroImage = '/about/hero/hero.png'
const weOfferIndustry = '/about/weoffer/industry.png'
const weOfferProf = '/about/weoffer/prof.png'
const weOfferSocial = '/about/weoffer/social.png'
const weOfferTopLeft = '/about/weoffer/top-left-bg.png'

const executiveBoard = [
    ['Ryan', 'President', 'ryan.png'],
    ['Jae', 'President', 'jae.png'],
    ['Ritam', 'External VP', 'ritam.png'],
    ['Dhruv', 'External VP'],
    ['Trinity', 'Internal VP', 'trinity.jpg'],
    ['Alyssa', 'Internal VP', 'alyssa.jpg'],
    ['Yuting', 'VP Marketing'],
    ['Lehuy', 'VP Professional Development', 'lui.webp'],
    ['Altay', 'VP Bootcamp Dev', 'altay.png'],
    ['Elaine', 'VP Bootcamp Design'],
    ['Maggie', 'VP Design', 'maggie.jpeg'],
    ['Marianne', 'VP Finance', 'marianne.jpeg'],
]

function About() {
    return (
        <main className="site-shell">
            <Navbar></Navbar>
            <section className="hero-section hero-with-scroll-link" id="top">
                <img className="hero-background hero-top-right" src={heroTopRight} alt="" />
                <img className="hero-background hero-bottom-left" src={heroBottomLeft} alt="" />
                <div className="section-content section-grid about-content">
                    <div className="section-copy">
                        <h2 className="line-heading" style={{ fontSize: "24px" }}>About us<hr /></h2>
                        <h2>Our priorities?<br /><span>DEVELOPMENT</span></h2>
                        <p>Web Development at Berkeley is UC Berkeley's premier development and design focused organization, bringing full-stack web development education and hands-on industry development experience to the UC Berkeley students.</p>
                    </div>
                    <StickerPhoto className="about-photo" src={heroImage} alt="The WDB community" />
                </div>
                <HeroScrollLink href="#whatweoffer">What We Offer</HeroScrollLink>
            </section>

            <section className="whatweoffer-section ruled-section" id="whatweoffer" aria-labelledby="whatweoffer-heading" tabIndex={-1}>
                <img className="industry-top-left" src={weOfferTopLeft} alt="" />
                <div className="section-content whatweoffer-content">
                    <h2 className="line-heading" id="whatweoffer-heading">What We Offer<hr></hr></h2>
                    <div className="whatweoffer-cards">
                        <div className="whatweoffer-card" style={{ backgroundColor: "#B9D067" }}>
                            <h1>Professional Development</h1>
                            <p>We host panel talks from companies such as Google and MongoDB, bringing in industry software engineers, designers, and product managers to speak exclusively to our members.</p>
                            <img aria-hidden="true" src={weOfferProf}></img>
                        </div>
                        <div className="whatweoffer-card" style={{ backgroundColor: "#5C2AEB" }}>
                            <h1 style={{color: "white"}}>Industry Projects</h1>
                            <p style={{ color: "white" }}>Every semester our dedicated external team sources a variety of clients with scopes ranging from brand design, backend development, or often a mixture of the two fields.</p>
                            <img aria-hidden="true" src={weOfferIndustry}></img>
                        </div>
                        <div className="whatweoffer-card" style={{ backgroundColor: "#74D4DF" }}>
                            <h1>Socials &amp; Club Events</h1>
                            <p>While we are professionally driven organization, our tight knit WDB community is something we’ve always cherished and constantly aim to foster a welcoming and diverse community of students.</p>
                            <img aria-hidden="true" src={weOfferSocial}></img>
                        </div>
                    </div>
                </div>
            </section>

            <section className="team-section ruled-section" id="team">
                <div className="section-content team-content">
                    <h2 className="line-heading">Meet the Team<hr></hr></h2>
                    <p>Our current Fall 2026 Executive Board</p>
                    <div className="team-cards">
                        {executiveBoard.map(([name, role, headshot]) => (
                            <div className="team-card" key={name}>
                                {headshot ? (
                                    <img className="team-photo" src={`/about/headshots/${headshot}`} alt="" loading="lazy" />
                                ) : (
                                    <div className="team-photo" aria-hidden="true" />
                                )}
                                <h2>{name}</h2>
                                <h3>{role}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer></Footer>
        </main>
    )
}

export default About
