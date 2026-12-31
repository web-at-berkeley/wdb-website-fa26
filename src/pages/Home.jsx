import { useEffect, useRef, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ArrowButton from '../components/ArrowButton.jsx'
import HeroScrollLink from '../components/HeroScrollLink.jsx'
import StickerArt from '../components/StickerArt.jsx'
import StickerPhoto from '../components/StickerPhoto.jsx'

const heroLaptop = '/home/hero/laptop.png'
const heroPostit = '/home/hero/postit.png'
const heroTag = '/home/hero/tag.png'
const heroTitle = '/home/hero/title.svg'
const heroTopLeft = '/home/hero/top-left-bg.png'
const heroBottomRight = '/home/hero/btm-right-bg.png'
const groupPhoto = '/home/who/who.png'
const industryTopLeft = '/home/industry/top-left-bg.png'
const industryBottomRight = '/home/industry/btm-right-bg.png'
const industryGraphic = '/home/industry/industry.png'
const whereGraphic = '/home/where/where.png'
const whereTopLeft = '/home/where/top-left-bg.png'
const whereBottomLeft = '/home/where/btm-left-bg.png'

const employerLogoRows = [
    {
        direction: 'left',
        names: 'Microsoft, Google, OpenAI, Apple, Figma, Tesla, Meta, DoorDash, and Datadog',
        additional: [['Quizlet', 'quizlet', 291], ['Atlassian', 'atlassian', 519], ['X', 'x', 104]],
    },
    {
        direction: 'right',
        names: 'Notion, Amazon, Spotify, Roblox, Jane Street, Databricks, Coinbase, and Reddit',
        additional: [['Scale AI', 'scale', 261], ['Adept', 'adept', 440], ['Hudson River Trading', 'hrt', 204]],
    },
]

const tracks = [
    ['if', '{ industry }', 'Building The Next Generation Of Devs & Designers', "In our development initiative, we allow experienced developers to gain hands-on experience working with industry clients. Students will partake in the software engineering lifecycle, leading the design, build, and deployment stages of the client's website."],
    ['elif', '{ bootcamp }', 'Transforming Students Into Professionals', "WDB's Product Bootcamp bridges the gap between classroom-based education and industry-level design and development through real-world projects, best practices, and personalized mentorship."],
    ['else', '{ education }', 'Giving Back To The Community', "We teach UC Berkeley's official full-stack web development decal, provide public resources, and host workshops."],
]

function Home() {
    const [openTrack, setOpenTrack] = useState(0)
    const industryList = useRef(null)

    useEffect(() => {
        if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return
        if (typeof IntersectionObserver !== 'function') return

        const observer = new IntersectionObserver((entries) => {
            for (const { target, intersectionRatio } of entries) {
                if (intersectionRatio < 0.75) continue

                target.classList.add('industry-heading-highlight')
                observer.unobserve(target)
            }
        }, { threshold: 0.75 })

        const buttons = industryList.current.querySelectorAll('.industry-heading')
        buttons.forEach(button => observer.observe(button))

        return () => observer.disconnect()
    }, [])

    return (
        <main className="site-shell">
            <Navbar></Navbar>
            <section className="hero-section hero-with-scroll-link" id="top">
                <img className="hero-background hero-top-left" src={heroTopLeft} alt="" />
                <img className="hero-background hero-bottom-right" src={heroBottomRight} alt="" />
                <StickerPhoto className="hero-laptop" src={heroLaptop} alt="Laptop keyboard collage" />
                <StickerArt className="hero-postit" src={heroPostit} />
                <StickerArt className="hero-tag" src={heroTag} />
                <div className="hero-content">
                    <img className="hero-title" src={heroTitle} alt="Web Development at Berkeley" />
                    <div className="hero-actions">
                        <ArrowButton href="/apply">Apply Now</ArrowButton>
                        <ArrowButton href="/contact">Work with Us</ArrowButton>
                    </div>
                </div>
                <HeroScrollLink href="#who">Meet WDB</HeroScrollLink>
            </section>

            <section className="who-section ruled-section" id="who" aria-labelledby="who-heading" tabIndex={-1}>
                <div className="section-content section-grid industry-grid">
                    <img className="industry-photo" src={groupPhoto} alt="The WDB community" />
                    <div className="section-copy">
                        <h2 id="who-heading">Who We Are</h2>
                        <p>Web Development at Berkeley is UC Berkeley's premier development and design focused organization, bringing full-stack web development education and hands-on industry development experience to UC Berkeley students.</p>
                    </div>
                </div>
            </section>

            <section className="industry-section ruled-section" id="industry">
                <img className="section-background industry-top-left" src={industryTopLeft} alt="" />
                <img className="section-background industry-bottom-right" src={industryBottomRight} alt="" />
                <div className="section-content industry-content">
                    <div className="industry-list" ref={industryList}>
                        {tracks.map(([lead, title, heading, copy], index) => {
                            const isOpen = openTrack === index
                            const panelId = `industry-panel-${lead}`

                            return (
                                <div className="industry-row" key={title}>
                                    <h2>
                                        <button
                                            className="industry-heading"
                                            type="button"
                                            aria-expanded={isOpen}
                                            aria-controls={panelId}
                                            onClick={() => setOpenTrack(index)}
                                        >
                                            {lead} {title}<b aria-hidden="true">→</b>
                                        </button>
                                    </h2>
                                    <div className="industry-panel" id={panelId} inert={!isOpen}>
                                        <div className="industry-panel-inner">
                                            <div className="industry-copy">
                                                <strong>{heading}</strong>
                                                <small>{copy}</small>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    <div className="industry-art">
                        <img src={industryGraphic} alt="Illustrated program pathways" />
                    </div>
                </div>
            </section>

            <section className="work-section ruled-section" id="work">
                <img className="section-background where-top-left" src={whereTopLeft} alt="" />
                <img className="section-background where-bottom-left" src={whereBottomLeft} alt="" />
                <div className="work-content">
                    <div className="work-heading">
                        <h2>Where We Work</h2>
                        <p>Students with experience at the world's most influential companies</p>
                    </div>
                    <div className="logo-marquee">
                        {employerLogoRows.map(({ direction, names, additional }, index) => (
                            <div
                                className={`logo-marquee-row logo-marquee-row-${direction}`}
                                key={direction}
                                role="region"
                                aria-label={`Companies where WDB members have worked, row ${index + 1}`}
                                tabIndex={0}
                            >
                                <div className="logo-marquee-track">
                                    {[false, true].map(isCopy => (
                                        <div
                                            key={isCopy ? 'copy' : 'original'}
                                            className={`logo-marquee-set${isCopy ? ' logo-marquee-copy' : ''}`}
                                            aria-hidden={isCopy || undefined}
                                        >
                                            <div className="logo-wall-window">
                                                <img src={whereGraphic} width={3456} height={246} alt={isCopy ? '' : names} />
                                            </div>
                                            {additional.map(([name, file, width]) => (
                                                <img className="logo-marquee-addition" key={file} src={`/home/where/companies/${file}.png`} width={width} height={330} alt={isCopy ? '' : name} />
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer></Footer>
        </main>
    )
}

export default Home
