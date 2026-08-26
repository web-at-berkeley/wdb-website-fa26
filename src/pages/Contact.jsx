import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ArrowButton from '../components/ArrowButton.jsx'

const heroTopLeft = '/about/hero/top-left-bg.png'
const heroBottomRight = '/home/hero/btm-right-bg.png'
const heroStudent = '/contact/hero/student.png'
const heroClient = '/contact/hero/client.png'

function Contact() {
    return (
        <main className="site-shell">
            <Navbar></Navbar>
            <section className="hero-section" id="top">
                <img className="hero-background hero-top-left" src={heroTopLeft} alt="" />
                <img className="hero-background hero-bottom-right" src={heroBottomRight} alt="" />
                <div className="section-content section-grid contact-content">
                    <div className="section-copy">
                        <div style={{marginBottom: '50px'}}>
                            <img className="hero-background hero-client" src={heroClient} alt="" />
                            <h2 className="line-heading">Client Questions?<hr></hr></h2>
                            <p>Web Development at Berkeley is constantly sourcing projects for our upcoming semesters! If you have any questions regarding our contract formation process, how we organize projects internally, or if you already have a exciting project for us, please reach out!</p>
                            <ArrowButton>Shoot us with an Email</ArrowButton>
                        </div>
                        <div>
                            <img className="hero-background hero-student" src={heroStudent} alt="" />
                            <h2 className="line-heading">Student Questions?<hr></hr></h2>
                            <p>Are you a prospective applicant wondering about our recruitment timeline, feel free to ask your questions here! If you’d like to have a more personal chat with one of our amazing executive members, check out our about us page and schedule a coffee chat with us!</p>
                            <ArrowButton>Let us know!</ArrowButton>
                        </div>
                    </div>
                    <div>
                        <form className="contact-form">
                            <h2>Client Email:</h2>
                            <label for="name">Full Name:</label>
                            <input type="text" id="name" name="name" />
                            <label for="company">Company Name:</label>
                            <input type="text" id="company" name="company" />
                            <label for="email">Email:</label>
                            <input type="email" id="email" name="email" />
                            <label for="subject">Subject:</label>
                            <input type="text" id="subject" name="subject" />
                            <label for="message">Message:</label>
                            <textarea id="message" name="message"></textarea>
                            <ArrowButton>Submit</ArrowButton>
                        </form>
                    </div>
                </div>
            </section>

            <Footer></Footer>
        </main>
    )
}

export default Contact