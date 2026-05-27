import { useState } from 'react'
import {Routes,Route,Link} from 'react-router-dom'
import './App.css'
import Section1 from './section1/section1'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>


      <Routes>
        <Route path='/' index element={<Section1/>}/>

      </Routes>
    </>
  )
}

export default App
