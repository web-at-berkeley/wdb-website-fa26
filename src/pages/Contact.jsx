import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ArrowButton from '../components/ArrowButton.jsx'
import StickerArt from '../components/StickerArt.jsx'
import { contactEmailHref } from '../contactEmail.js'

const heroTopLeft = '/about/hero/top-left-bg.png'
const heroBottomRight = '/home/hero/btm-right-bg.png'
const heroStudent = '/contact/hero/student.png'
const heroClient = '/contact/hero/client.png'
const studentQuestionsUrl = 'https://airtable.com/embed/appX7PITLMLLuZxv4/shreDYHUxGIWIQKOQ?viewControls=on'

function handleClientSubmit(event) {
    event.preventDefault()

    const fields = new FormData(event.currentTarget)
    const company = fields.get('company').trim()
    const subject = fields.get('subject').trim()
    const body = [
        `Full name: ${fields.get('name').trim()}`,
        ...(company ? [`Company: ${company}`] : []),
        `Email: ${fields.get('email').trim()}`,
        '',
        fields.get('message').trim().replace(/\r?\n/g, '\r\n'),
    ].join('\r\n')

    window.location.href = `${contactEmailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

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
                            <StickerArt className="hero-background hero-client" src={heroClient} />
                            <h2 className="line-heading">Client Questions?<hr></hr></h2>
                            <p>Web Development at Berkeley is constantly sourcing projects for our upcoming semesters! If you have any questions regarding our contract formation process, how we organize projects internally, or if you already have a exciting project for us, please reach out!</p>
                            <ArrowButton href={contactEmailHref}>Shoot Us an Email</ArrowButton>
                        </div>
                        <div>
                            <StickerArt className="hero-background hero-student" src={heroStudent} />
                            <h2 className="line-heading">Student Questions?<hr></hr></h2>
                            <p>Are you a prospective applicant wondering about our recruitment timeline, feel free to ask your questions here! If you’d like to have a more personal chat with one of our amazing executive members, check out our about us page and schedule a coffee chat with us!</p>
                            <details className="student-questions">
                                <ArrowButton as="summary">Let us know!</ArrowButton>
                                <iframe
                                    className="airtable-embed"
                                    title="Student questions form"
                                    src={studentQuestionsUrl}
                                    loading="lazy"
                                    width="100%"
                                    height="533"
                                />
                            </details>
                        </div>
                    </div>
                    <div>
                        <form className="contact-form" onSubmit={handleClientSubmit}>
                            <h2>Client Email:</h2>
                            <label htmlFor="name">Full Name:</label>
                            <input type="text" id="name" name="name" autoComplete="name" required />
                            <label htmlFor="company">Company Name (optional):</label>
                            <input type="text" id="company" name="company" autoComplete="organization" />
                            <label htmlFor="email">Email:</label>
                            <input type="email" id="email" name="email" autoComplete="email" required />
                            <label htmlFor="subject">Subject:</label>
                            <input type="text" id="subject" name="subject" required />
                            <label htmlFor="message">Message:</label>
                            <textarea id="message" name="message" required />
                            <ArrowButton as="button" type="submit">Open Email Draft</ArrowButton>
                            <p>Send the draft from your email app to reach our team.</p>
                        </form>
                    </div>
                </div>
            </section>

            <Footer></Footer>
        </main>
    )
}

export default Contact
