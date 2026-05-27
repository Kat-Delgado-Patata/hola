import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

//components
import Header from './Components/Header/Header'
import Nav from './Components/Nav/Nav'

//pages
import Home from './Pages/Home/Home'
import Characters from './Pages/Characters/Characters'
import CharacterDetail from './Pages/CharactersDetails/CharactersDetails'
import Error from './Pages/Error/Error'

function App() {
  

  return (
    <Router>
      <Header />
      <Nav />
      <Routes>

    <Route path='/' element={<Home />} />

    <Route
      path='/characters'
      element={<Characters />}
    />

    <Route
      path='/characters/:id'
      element={<CharacterDetail />}
    />

    <Route
      path='*'
      element={<Error />}
    />

  </Routes>
    </Router>
  )
}


export default App
