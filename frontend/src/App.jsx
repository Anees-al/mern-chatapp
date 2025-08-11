import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Loginpage from './pages/Loginpage'
import Profilepage from './pages/Profilepage'
import background from './assets/moonbg.jpg'

const App = () => {
  return (
    <div style={{backgroundImage:`url(${background})`, backgroundSize:'cover'}}>
      <Routes>
        <Route path='/'  element={<Homepage/>}/>
        <Route path='/login' element={<Loginpage/>}/>
        <Route path='/profile' element={<Profilepage/>}/>
      </Routes>
    </div>
  )
}

export default App
