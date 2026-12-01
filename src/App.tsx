import ImageUpload from './components/ImageUpload'

const App = () => {
  return (
    <div>
      <ImageUpload onImageConverted={(img)=>{console.log(img)}}/>
    </div>
  )
}

export default App