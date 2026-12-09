import { useEffect, useState } from 'react'
import ImageUpload from './components/ImageUpload'
import ImageSticker from './components/ImageSticker'
import NewImage from './components/NewImage'

export type StoryImage = {
  imageBase64: string,
  date: string,
  time: number
}

const App = () => {
  const [images, setImages] = useState<StoryImage[]>([])

  const uploadImage = (img: string) => {
    const currentImage:StoryImage = {
      imageBase64: img,
      date: (new Date()).toLocaleString(),
      time: 30
    }
    setImages(prev => [...prev, currentImage])
  }

  useEffect(()=>{
    const intervalId = setInterval(()=>{
      const currentDate = new Date()
      images.forEach(image => {
        const imageDate = new Date(image.date)
        const time = currentDate.getTime() - imageDate.getTime()
        if(time > 30 * 1000){          
          setImages(prev => prev.filter(e => e !== image))
        }else{
          setImages(prev => prev.map(e => {
            if(e === image){
              return {
                ...e,
                time: 30 - Math.floor(time / 1000)
              }
            }
            return e
          })) 
        }
      })

    },1000)

    return ()=>{
      clearInterval(intervalId)      
    }
  },[images])

  return (
    <div>
      <div className="wrapper">
        <NewImage uploadImage={(img)=>uploadImage(img)}/>
        {images.map(image => <ImageSticker image={image}/>)}
      </div>
    </div>
  )
}

export default App