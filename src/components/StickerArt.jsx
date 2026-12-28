function StickerArt({ className, src }) {
    return (
        <div className={`sticker-art ${className}`} aria-hidden="true">
            <img src={src} alt="" />
        </div>
    )
}

export default StickerArt
