
import { Routes, Route } from 'react-router-dom'

import Header from './Components/Header'
import Footer from './Components/Footer'

import Home from './Pages/Home'
import Showcase from './Pages/Showcase'

import './App.css'

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/showcase" element={<Showcase />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
