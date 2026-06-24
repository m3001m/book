import React from 'react'
import Home from './components/Home'
import { Routes , Route } from "react-router-dom"
import About from './components/About'

const App = () => {
 
  return (
    <>
      <Routes>
        
        <Route  path="/" element={<Home/>}/>
        <Route path="/about/:id" element={<About/>}/>
      </Routes>
    </>
  )
}

export default App