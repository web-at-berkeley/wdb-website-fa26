const arrowAsset =
    '/shared/arrow.svg'

function ArrowButton({ children, href = '#contact' }) {
    return (
        <a className="arrow-button" href={href}>
            <span>{children}</span>
            <img src={arrowAsset} alt="" />
        </a>
    )
}

export default ArrowButton