import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ArrowButton from '../components/ArrowButton.jsx'
import HeroScrollLink from '../components/HeroScrollLink.jsx'
import StickerArt from '../components/StickerArt.jsx'
import { contactEmailHref } from '../contactEmail.js'

const heroTopLeft = '/services/hero/top-left-bg.png'
const heroBottomRight = '/services/hero/btm-right-bg.png'
const heroPencils = '/services/hero/pencils.png'
const projectEmailSubject = 'Question about WDB projects'
const projectEmailBody = 'Hi WDB,\r\n\r\nI’d like to learn more about your past projects.\r\n\r\n'
const projectEmailHref = `${contactEmailHref}?subject=${encodeURIComponent(projectEmailSubject)}&body=${encodeURIComponent(projectEmailBody)}`

function Services() {
    return (
        <main className="site-shell">
            <Navbar></Navbar>
            <section className="hero-section hero-with-scroll-link" id="top">
                <img className="hero-background hero-top-left" src={heroTopLeft} alt="" />
                <img className="hero-background hero-bottom-right services-hero-pattern" src={heroBottomRight} alt="" />
                <StickerArt className="hero-background hero-bottom-right services-mouse-sticker" src={heroBottomRight} />
                <div className="section-content section-grid services-content">
                    <div className="section-copy">
                        <h2 className="line-heading">Our Services<hr></hr></h2>
                        <p>Web Development at Berkeley is UC Berkeley's premier development and design focused organization, bringing full-stack web development education and hands-on industry development experience to the UC Berkeley students.</p>
                        <div className="services-two-col">
                            <div>
                                <h1>15+</h1>
                                <h1>30+</h1>
                                <h1>20+</h1>
                            </div>
                            <div>
                                <p>Websites built for other UC Berkeley organizations</p>
                                <p>Web apps built for companies and rising startups</p>
                                <p>Public workshops held for the UC Berkeley community</p>
                            </div>
                        </div>
                        <ArrowButton href="/contact" style={{marginLeft:"auto"}}>Work with Us</ArrowButton>
                    </div>
                    <div style={{position: 'relative'}}>
                        <StickerArt className="hero-background hero-pencils" src={heroPencils} />
                        <h2 className="line-heading">Design Branch<hr></hr></h2>
                        <p>Web Development at Berkeley’s Design Branch is responsible for the initial stages of our projects, where they carry out and synthesize extensive research inot key design strategies that model the final product.</p>                        <ul><li>Brand Strategy</li>
                            <li>UI/UX Research</li>
                            <li>Interaction Design</li>
                            <li>Web Design</li>
                            <li>Design Systems</li></ul>
                        <h2 className="line-heading">Development Branch<hr></hr></h2>
                        <p>Web Development at Berkeley’s Development Branch is responsible for building and delivering high-impact, product-grade solutions for our clients using modern technologies and frameworks.</p>
                        <ul>
                            <li>AI/ML Integration</li>
                            <li>Frontend Engineering</li>
                            <li>DevOps</li>
                            <li>API Design</li>
                            <li>Backend Engineering</li>
                        </ul>
                    </div>
                </div>
                <HeroScrollLink href="#projects">See Past Projects</HeroScrollLink>
            </section>

            <section className="team-section ruled-section" id="projects" aria-labelledby="projects-heading" tabIndex={-1}>
                <div className="section-content team-content">
                    <h2 className="line-heading" id="projects-heading">Our Past Projects<hr></hr></h2>
                    <p>Reach out to us directly to learn more about our projects!</p>
                    <div className="project-cards">
                        <div className="project-card"><img aria-hidden="true" src=""></img><h2>Name</h2><h3>Role</h3><p>Description</p></div>
                        <div className="project-card"><img aria-hidden="true" src=""></img><h2>Name</h2><h3>Role</h3><p>Description</p></div>
                        <div className="project-card"><img aria-hidden="true" src=""></img><h2>Name</h2><h3>Role</h3><p>Description</p></div>
                        <div className="project-card"><img aria-hidden="true" src=""></img><h2>Name</h2><h3>Role</h3><p>Description</p></div>
                        <div className="project-card"><img aria-hidden="true" src=""></img><h2>Name</h2><h3>Role</h3><p>Description</p></div>
                        <div className="project-card"><img aria-hidden="true" src=""></img><h2>Name</h2><h3>Role</h3><p>Description</p></div>
                    </div>
                    <div style={{ marginTop: "50px", display: "flex", justifyContent: "center" }}>
                        <ArrowButton href={projectEmailHref}>Like the projects? Shoot us an email</ArrowButton>
                    </div>
                </div>
            </section>

            <Footer></Footer>
        </main>
    )
}

export default Services
