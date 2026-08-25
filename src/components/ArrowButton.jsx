const arrowAsset =
    'https://www.figma.com/api/mcp/asset/98bb6676-b7fa-4894-9ce4-ef3e297cbfb5.svg'

function ArrowButton({ children, href = '#contact' }) {
    return (
        <a className="arrow-button" href={href}>
            <span>{children}</span>
            <img src={arrowAsset} alt="" />
        </a>
    )
}

export default ArrowButton