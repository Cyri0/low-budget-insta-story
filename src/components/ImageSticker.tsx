import type { StoryImage } from "../App"

type ImageStickerType = {
    image: StoryImage
}

const ImageSticker = ({image}:ImageStickerType) => {
  return (
    <div className="imageHolder" style={{
        background: `conic-gradient(
        transparent ${image.time * 12}deg,
        green 0deg
        )`
    }}>
         <img src={image.imageBase64} title={image.date} />
    </div>
  )
}

export default ImageSticker