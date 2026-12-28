import NewTabLink from './NewTabLink.jsx'

const arrowAsset =
    '/shared/arrow.svg'

function ArrowButton({ children, newTab = false, as: Element = newTab ? NewTabLink : 'a', href = '#contact', type }) {
    return (
        <Element className="arrow-button" href={Element === 'a' || Element === NewTabLink ? href : undefined} type={type}>
            <span>{children}</span>
            <img src={arrowAsset} alt="" />
        </Element>
    )
}

export default ArrowButton
