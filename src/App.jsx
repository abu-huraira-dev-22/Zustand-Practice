import Navbar from './Components/Navbar'
import useMyStore from './store'

const App = () => {
  const state = useMyStore()
  console.log(state)
  
  return (
    <div>
      <Navbar/>
    </div>
  )
}

export default App
