function StickerPhoto({ className, src, alt }) {
    return (
        <div className={`sticker-photo ${className}`} style={{ '--sticker-photo-source': `url("${src}")` }}>
            <img src={src} alt={alt} />
        </div>
    )
}

export default StickerPhoto
