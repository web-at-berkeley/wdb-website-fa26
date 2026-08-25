import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ArrowButton from '../components/ArrowButton.jsx'

const heroTopRight = '/about/hero/top-right-bg.png'
const heroBottomLeft = '/about/hero/btm-left-bg.png'
const heroImage = '/about/hero/hero.png'
const weOfferIndustry = '/about/weoffer/industry.png'
const weOfferProf = '/about/weoffer/prof.png'
const weOfferSocial = '/about/weoffer/social.png'
const weOfferTopLeft = '/about/weoffer/top-left-bg.png'

function About() {
    const [openTrack, setOpenTrack] = useState(0)

    return (
        <main className="site-shell">
            <Navbar></Navbar>
            <section className="hero-section" id="top">
                <img className="hero-background hero-top-right" src={heroTopRight} alt="" />
                <img className="hero-background hero-bottom-left" src={heroBottomLeft} alt="" />
                <div className="section-content section-grid about-content">
                    <div className="section-copy"><h2 className="line-heading" style={{ fontSize: "24px" }}>About us<hr></hr></h2><h2>Our priorities?<br></br><span>DEVELOPMENT</span></h2><p>Web Development at Berkeley is UC Berkeley's premier development and design focused organization, bringing full-stack web development education and hands-on industry development experience to the UC Berkeley students.</p><ArrowButton>Learn More</ArrowButton></div>
                    <img className="about-photo" src={heroImage} alt="The WDB community" />
                </div>
            </section>

            <section className="whatweoffer-section" id="whatweoffer">
                <img className="hero-background industry-top-left" src={weOfferTopLeft} alt="" />
                <div className="section-content whatweoffer-content">
                    <h2 className="line-heading">What We Offer<hr></hr></h2>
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

            <section className="team-section" id="team">
                <div className="section-content team-content">
                    <h2 className="line-heading">Meet the Team<hr></hr></h2>
                    <p>Our current Fall 2026 Executive Board</p>
                    <div className="team-cards">
                        <div className="team-card"><img aria-hidden="true" src=""></img><h2>Name</h2><h3>Role</h3></div>
                        <div className="team-card"><img aria-hidden="true" src=""></img><h2>Name</h2><h3>Role</h3></div>
                        <div className="team-card"><img aria-hidden="true" src=""></img><h2>Name</h2><h3>Role</h3></div>
                        <div className="team-card"><img aria-hidden="true" src=""></img><h2>Name</h2><h3>Role</h3></div>
                        <div className="team-card"><img aria-hidden="true" src=""></img><h2>Name</h2><h3>Role</h3></div>
                        <div className="team-card"><img aria-hidden="true" src=""></img><h2>Name</h2><h3>Role</h3></div>
                    </div>
                </div>
            </section>

            <Footer></Footer>
        </main>
    )
}

export default About