import { useEffect, useState } from 'react'
import ImageUpload from './components/ImageUpload'

type StoryImage = {
  imageBase64: string,
  date: string
}

const App = () => {
  const [images, setImages] = useState<StoryImage[]>([])

  const uploadImage = (img: string) => {
    const currentImage:StoryImage = {
      imageBase64: img,
      date: (new Date()).toLocaleString()
    }
    setImages(prev => [...prev, currentImage])
  }

  useEffect(()=>{
    const intervalId = setInterval(()=>{
      const currentDate = new Date()
      images.forEach(image => {
        const imageDate = new Date(image.date)
        
        if(currentDate.getTime() - imageDate.getTime() > 30 * 1000){          
          setImages(prev => prev.filter(e => e !== image))
        }
      })

    },1000)

    return ()=>{
      clearInterval(intervalId)      
    }
  },[images])

  return (
    <div>
      <ImageUpload onImageConverted={(img)=>uploadImage(img)}/>

      <div className="wrapper">
        {images.map(image => <img src={image.imageBase64} title={image.date} />)}
      </div>
    </div>
  )
}

export default App