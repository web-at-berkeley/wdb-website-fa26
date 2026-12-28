import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ArrowButton from '../components/ArrowButton.jsx'
import StickerArt from '../components/StickerArt.jsx'

const heroTopLeft = '/apply/hero/top-left-bg.png'
const heroBottomRight = '/apply/hero/btm-right-bg.png'
const heroText = '/apply/hero/recruitment.png'
const heroWDB = '/apply/hero/wdb.png'
const heroBrackets = '/apply/hero/brackets.png'
const applicationUrl = 'https://forms.gle/yz3CkhR9M7ik2n6F7'
const coffeeChatUrl = 'https://airtable.com/embed/appC3CkSjOO8xpTJt/shrnZC1JZhImrslmS?viewControls=on'
const applicationDescription = 'Whether you are just beginning your journey in web development/design or you’re experienced and looking to contribute to tangible projects, there is a place for you in WDB. Apply to join a community centered around Development, Design, and Education.'
const infosessionDescription = 'Want to learn what we’re all about? Get to know our club and DeCal at our infosessions! (Both days will have the same content).'

const publicEvents = [
    {
        title: 'Applications Open',
        date: 'Wednesday 1/20 – Friday 1/29',
        description: applicationDescription,
        application: true,
    },
    {
        title: 'Coffee Chats Available',
        date: 'Wednesday 1/20 – Friday 1/29',
        description: 'Get to know our club through our members’ experiences.',
        coffeeChats: true,
    },
    {
        title: 'Clubs & Cookies',
        date: 'Monday 1/25, 8–10 PM',
        location: 'TBD',
        description: 'New to the tech scene at Cal? Craving some yummy cookies? Come join us at Clubs and Cookies, an event where you can learn about some of the biggest tech clubs on campus. Meet members from WDB and 10+ additional technical clubs. All in one delicious event where you can chat directly with current members!',
    },
    {
        title: 'Infosession #1',
        date: 'Tuesday 1/26, 8–9:30 PM',
        location: 'TBD',
        description: infosessionDescription,
    },
    {
        title: 'Infosession #2',
        date: 'Thursday 1/28, 8–9:30 PM',
        location: 'TBD',
        description: infosessionDescription,
    },
    {
        title: 'Club Application Due!',
        date: 'Friday 1/29 at 5 PM',
        description: 'Submit your application before 5 PM to join WDB!',
        application: true,
    },
]

const inviteOnlyEvents = [
    {
        title: 'Design Challenge',
        date: 'Saturday 1/30 – Monday 2/1',
        description: 'Structured like a real company/client design project, our take-home design challenge will be used to evaluate your design skills and interest in the club.',
    },
    { title: 'Technical Interviews', date: 'Sunday 1/31 – Tuesday 2/2', description: 'Details to be announced.' },
    { title: 'Social Night', date: 'Wednesday 2/3, 9 PM', description: 'Details to be announced.' },
    { title: 'Behavioral Round', date: 'Wednesday 2/3 – Thursday 2/4', description: 'Details to be announced.' },
]

function Apply() {
    return (
        <main className="site-shell">
            <Navbar></Navbar>
            <section className="hero-section ruled-section apply-hero" id="top">
                <img className="hero-background hero-top-left" src={heroTopLeft} alt="" />
                <img className="hero-background hero-bottom-right" src={heroBottomRight} alt="" />
                <div className="hero-content">
                    <div className="apply-title">
                        <StickerArt className="hero-background hero-wdb" src={heroWDB} />
                        <StickerArt className="hero-background hero-brackets" src={heroBrackets} />
                        <h2 className="line-heading">Spring 2027<hr></hr></h2>
                        <img className="hero-title" src={heroText} alt="Recruitment" />
                        <p>
                            <strong>Application Deadline: Friday, January 29 at 5 PM</strong><br></br>
                            {applicationDescription}
                        </p>
                    </div>
                    <div className="hero-actions">
                        <ArrowButton href={applicationUrl} newTab>Club Application</ArrowButton>
                    </div>
                </div>
            </section>

            <section className="timeline-section ruled-section" id="timeline">
                <div className="section-content timeline-content">
                    <h2 className="line-heading">Recruitment Timeline<hr></hr></h2>
                    <div className="apply-cards">
                        {publicEvents.map(({ title, date, location, description, application, coffeeChats }) => (
                            <article className="apply-card" key={title}>
                                <p className="apply-event-date">{date}</p>
                                <h3>{title}</h3>
                                {location && <p><strong>Location:</strong> {location}</p>}
                                <p>{description}</p>
                                {application && <ArrowButton href={applicationUrl} newTab>Club Application</ArrowButton>}
                                {coffeeChats && (
                                    <details className="coffee-chats" id="chat">
                                        <summary>View coffee chat availability</summary>
                                        <iframe
                                            title="WDB coffee chat availability"
                                            src={coffeeChatUrl}
                                            loading="lazy"
                                            width="100%"
                                            height="533"
                                        />
                                    </details>
                                )}
                            </article>
                        ))}
                    </div>
                    <h3 className="line-heading invite-only-heading">Invite-only events<hr /></h3>
                    <div className="apply-cards">
                        {inviteOnlyEvents.map(({ title, date, description }) => (
                            <article className="apply-card" key={title}>
                                <p className="apply-event-date">{date}</p>
                                <h4>{title}</h4>
                                <p>{description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <Footer></Footer>
        </main>
    )
}

export default Apply
