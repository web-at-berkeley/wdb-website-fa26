import { useRef, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ArrowButton from '../components/ArrowButton.jsx'
import HeroScrollLink from '../components/HeroScrollLink.jsx'
import StickerArt from '../components/StickerArt.jsx'
import './Apply.css'

const heroTopLeft = '/apply/hero/top-left-bg.png'
const heroBottomRight = '/apply/hero/btm-right-bg.png'
const heroText = '/apply/hero/recruitment.png'
const heroWDB = '/apply/hero/wdb.png'
const heroBrackets = '/apply/hero/brackets.png'
const applicationUrl = 'https://forms.gle/yz3CkhR9M7ik2n6F7'
const coffeeChatUrl = 'https://airtable.com/embed/appC3CkSjOO8xpTJt/shrnZC1JZhImrslmS?viewControls=on'
const applicationDescription = 'Whether you are just beginning your journey in web development/design or you’re experienced and looking to contribute to tangible projects, there is a place for you in WDB. Apply to join a community centered around Development, Design, and Education.'
const infosessionDescription = 'Want to learn what we’re all about? Get to know our club and DeCal at our infosessions! (Both days will have the same content).'
const openPeriod = 'Wednesday 1/20 – Friday 1/29'
const applicationDeadline = 'Friday 1/29 at 5 PM'
const dateToBeAnnounced = 'Date to be announced'
const timelineArt = '/apply/timeline'

const events = [
    {
        title: 'Applications Open',
        date: openPeriod,
        location: 'Online',
        icon: ['applications-open.png', 82],
        description: applicationDescription,
        application: true,
    },
    {
        title: 'Coffee Chats Open',
        date: openPeriod,
        location: 'Online booking',
        icon: ['coffee-chats.png', 99],
        description: 'Get to know our club through our members’ experiences.',
        coffeeChats: true,
    },
    {
        title: 'Clubs & Cookies',
        date: 'Monday 1/25, 8–10 PM',
        location: 'Location TBD',
        icon: ['clubs-and-cookies.png', 76],
        description: 'New to the tech scene at Cal? Craving some yummy cookies? Come join us at Clubs and Cookies, an event where you can learn about some of the biggest tech clubs on campus. Meet members from WDB and 10+ additional technical clubs. All in one delicious event where you can chat directly with current members!',
    },
    {
        title: 'Infosession #1',
        date: 'Tuesday 1/26, 8–9:30 PM',
        location: 'Location TBD',
        icon: ['infosession-1.png', 137],
        description: infosessionDescription,
    },
    {
        title: 'Infosession #2',
        date: 'Thursday 1/28, 8–9:30 PM',
        location: 'Location TBD',
        icon: ['infosession-2.png', 89],
        description: infosessionDescription,
    },
    {
        title: 'Club Application Due!',
        date: applicationDeadline,
        location: 'Online',
        icon: ['club-application-due.png', 124],
        description: 'Submit your application before 5 PM to join WDB!',
        application: true,
    },
    {
        title: 'Design Challenge',
        date: 'Saturday 1/30 – Monday 2/1',
        location: 'Invite only',
        icon: ['design-challenge.png', 145],
        description: 'Structured like a real company/client design project, our take-home design challenge will be used to evaluate your design skills and interest in the club.',
    },
    {
        title: 'Technical Interviews',
        date: 'Sunday 1/31 – Tuesday 2/2',
        location: 'Invite only',
        icon: ['technical-interviews.png', 103],
        description: 'Details to be announced.',
    },
    {
        title: 'Social Night',
        date: 'Wednesday 2/3, 9 PM',
        location: 'Invite only',
        icon: ['social-night.png', 122],
        description: 'Details to be announced.',
    },
    {
        title: 'Behavioral Round',
        date: 'Wednesday 2/3 – Thursday 2/4',
        location: 'Invite only',
        icon: ['behavioral-round.png', 149],
        description: 'Details to be announced.',
    },
    {
        title: 'Final Decisions Release',
        date: dateToBeAnnounced,
        icon: ['final-decisions.png', 116],
        description: 'The Spring 2027 decision release date will be announced separately.',
    },
]

function Apply() {
    const [selectedIndex, setSelectedIndex] = useState(0)
    const timelineTrack = useRef(null)
    const selectedEvent = events[selectedIndex]

    function selectEvent(index) {
        setSelectedIndex(index)

        const track = timelineTrack.current
        const card = track.children[index]
        const trackBounds = track.getBoundingClientRect()
        const cardBounds = card.getBoundingClientRect()
        const gutter = Number.parseFloat(window.getComputedStyle(track).paddingInlineStart)
        const leftOffset = cardBounds.left - trackBounds.left - gutter
        const rightOffset = cardBounds.right - trackBounds.right + gutter
        const scrollOffset = leftOffset < 0 ? leftOffset : Math.max(0, rightOffset)

        if (scrollOffset === 0) return

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        track.scrollBy({ left: scrollOffset, behavior: reduceMotion ? 'instant' : 'smooth' })
    }

    return (
        <main className="site-shell apply-page">
            <Navbar></Navbar>
            <section className="hero-section ruled-section hero-with-scroll-link apply-hero" id="top">
                <img className="hero-background hero-top-left" src={heroTopLeft} alt="" />
                <img className="hero-background hero-bottom-right" src={heroBottomRight} alt="" />
                <div className="hero-content">
                    <div className="apply-title">
                        <StickerArt className="hero-background hero-wdb" src={heroWDB} />
                        <StickerArt className="hero-background hero-brackets" src={heroBrackets} />
                        <div className="line-heading">Spring 2027<hr /></div>
                        <h1><img className="hero-title" src={heroText} alt="Recruitment" /></h1>
                        <p>
                            <strong>Application Deadline: Friday, January 29 at 5 PM</strong><br />
                            {applicationDescription}
                        </p>
                    </div>
                    <div className="hero-actions">
                        <ArrowButton href={applicationUrl} newTab>Club Application</ArrowButton>
                    </div>
                </div>
                <HeroScrollLink href="#timeline">Recruitment Timeline</HeroScrollLink>
            </section>

            <section className="timeline-section ruled-section" id="timeline" aria-labelledby="timeline-heading" tabIndex={-1}>
                <div className="apply-inner apply-timeline-heading">
                    <h2 className="line-heading" id="timeline-heading">Recruitment Timeline<hr /></h2>
                    <div className="apply-timeline-controls">
                        <button type="button" aria-label="Previous event" disabled={selectedIndex === 0} onClick={() => selectEvent(selectedIndex - 1)}>←</button>
                        <button type="button" aria-label="Next event" disabled={selectedIndex === events.length - 1} onClick={() => selectEvent(selectedIndex + 1)}>→</button>
                    </div>
                </div>
                <ol className="apply-event-track" ref={timelineTrack}>
                    {events.map(({ title, date, location, icon: [iconFile, iconWidth] }, index) => (
                        <li key={title}>
                            <button
                                className="apply-event"
                                type="button"
                                aria-pressed={index === selectedIndex}
                                aria-controls="apply-event-details"
                                onClick={() => selectEvent(index)}
                            >
                                <span className="apply-event-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                                <img
                                    className="apply-event-icon"
                                    src={`${timelineArt}/${iconFile}`}
                                    style={{ '--apply-icon-scale': iconWidth / 300 }}
                                    alt=""
                                />
                                <span className="apply-event-title">{title}</span>
                                <span className="apply-event-meta">
                                    {date}
                                    {location && (
                                        <span className="apply-event-location">
                                            <img src={`${timelineArt}/location-pin${index === selectedIndex ? '-active' : ''}.svg`} alt="" />
                                            {location}
                                        </span>
                                    )}
                                </span>
                            </button>
                        </li>
                    ))}
                </ol>
                <div className="apply-inner">
                    <article className="apply-event-details" id="apply-event-details">
                        <div aria-live="polite">
                            <h3>{selectedEvent.title}</h3>
                            <p className="apply-detail-date">{selectedEvent.date}{selectedEvent.location && ` · ${selectedEvent.location}`}</p>
                            <p className="apply-detail-description">{selectedEvent.description}</p>
                        </div>
                        {selectedEvent.application && <ArrowButton href={applicationUrl} newTab>Club Application</ArrowButton>}
                        {selectedEvent.coffeeChats && <ArrowButton href="#chat">Chat with Us</ArrowButton>}
                    </article>
                </div>
            </section>

            <section className="apply-chat-section ruled-section" id="chat" aria-labelledby="chat-heading">
                <div className="apply-inner">
                    <h2 className="line-heading" id="chat-heading">Chat with Us<hr /></h2>
                    <p>Learn about our club through the experience of our members!</p>
                    <iframe className="apply-chat-embed" title="WDB coffee chat availability" src={coffeeChatUrl} loading="lazy" />
                </div>
            </section>

            <Footer></Footer>
        </main>
    )
}

export default Apply
