import { useState } from "react"
import ImageUpload from "./ImageUpload"

type NewImageProps = {
  uploadImage: (img: string) => void
}

const NewImage = ({ uploadImage }: NewImageProps) => {

  const [toggle, setToggle] = useState(false)

  return (<>
    <button className="newImage" onClick={() => setToggle(true)}>➕</button>
    {toggle && 
    <section onClick={()=>setToggle(false)} className="newImageModal">
      <div onClick={e => e.stopPropagation()}>
        <button className="closeBtn" onClick={() => setToggle(false)}>X</button>
        <h2>Adj hozzá új képet!</h2>
        <ImageUpload onImageConverted={
          (img: string) => {
          uploadImage(img)
          setToggle(false)
          }
        } />
      </div>

    </section>}
  </>
  )
}

export default NewImage