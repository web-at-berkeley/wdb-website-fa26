import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ArrowButton from '../components/ArrowButton.jsx'

const heroTopLeft = '/apply/hero/top-left-bg.png'
const heroBottomRight = '/apply/hero/btm-right-bg.png'
const heroText = '/apply/hero/recruitment.png'
const heroWDB = '/apply/hero/wdb.png'
const heroBrackets = '/apply/hero/brackets.png'

function Apply() {
    return (
        <main className="site-shell">
            <Navbar></Navbar>
            <section className="hero-section ruled-section" id="top">
                <img className="hero-background hero-top-left" src={heroTopLeft} alt="" />
                <img className="hero-background hero-bottom-right" src={heroBottomRight} alt="" />
                <div className="hero-content">
                    <div className="apply-title">
                        <img className="hero-background hero-wdb" src={heroWDB} alt="" />
                        <img className="hero-background hero-brackets" src={heroBrackets} alt="" />
                        <h2 className="line-heading">Fall 2026<hr></hr></h2>
                        <img className="hero-title" src={heroText} alt="Recruitment" />
                        <p>
                            <strong>Application Deadline: Thursday, January 29th @ 11:59 PM</strong><br></br>
                            Whether you are just beginning your journey in web development/design or you’re experienced and looking to contribute to tangible projects, there is a place for you in WDB. Apply to join a community centered around Development, Design, and Education.
                        </p>
                    </div>
                    <div className="hero-actions"><ArrowButton>Club Application</ArrowButton></div>
                </div>
            </section>

            <section className="timeline-section ruled-section" id="timeline">
                <div className="section-content timeline-content">
                    <h2 className="line-heading">Recruitment Timeline<hr></hr></h2>
                    <div className="apply-cards">
                        <div className="apply-card"><img aria-hidden="true" src=""></img><h2>Applications Open</h2><h3>Thurs 1/23 - Thurs 1/23<br></br>@ ONLINE</h3></div>
                        <div className="apply-card"><img aria-hidden="true" src=""></img><h2>Applications Open</h2><h3>Thurs 1/23 - Thurs 1/23<br></br>@ ONLINE</h3></div>
                    </div>
                </div>
            </section>
            <section className="chat-section ruled-section" id="chat">
                <div className="section-content chat-content">
                    <h2 className="line-heading">Chat with Us<hr></hr></h2>
                    <iframe class="airtable-embed" src="https://airtable.com/embed/appC3CkSjOO8xpTJt/shrnZC1JZhImrslmS?viewControls=on" frameborder="0" onmousewheel="" width="100%" height="533"></iframe>
                </div>
            </section>

            <Footer></Footer>
        </main>
    )
}

export default Apply