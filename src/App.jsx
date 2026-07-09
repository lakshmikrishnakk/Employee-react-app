import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Addemployee from './components/Addemployee'
import Searchemployee from './components/Searchemployee'
import DeleteEmployee from './components/DeleteEmployee'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Viewemploye from './components/Viewemploye'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

        <BrowserRouter>
        <Routes>
          <Route path='/' element={<Addemployee/>} />
          <Route path='/search' element={<Searchemployee/>} />
          <Route path='/delete' element={<DeleteEmployee/>} />
          <Route path='/view' element={<Viewemploye/>} />
        </Routes>
        
        </BrowserRouter>






         </>
  )
}

export default App
