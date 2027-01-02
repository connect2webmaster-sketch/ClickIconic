
import { Routes, Route } from 'react-router-dom'

import Header from './Components/Header'
import Footer from './Components/Footer'

import Home from './Pages/Home'
import Showcase from './Pages/Showcase'
import AvailableDesign from './Pages/AvailableDesign'
import SoldDesign from './Pages/SoldDesign'
import WhoWeHelp from './Pages/WhoWeHelp'
import OurApproach from "./Pages/OurApproach";
import SuccessStories from "./Pages/SuccessStories";

import './App.css'

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/showcase" element={<Showcase />} />
          <Route path="/who-we-help" element={<WhoWeHelp />} />
          <Route path="/our-approach" element={<OurApproach />} />
          <Route path="/success-stories" element={<SuccessStories />} />

          <Route
            path="/showcase/available/:id"
            element={<AvailableDesign />}
          />

          <Route
            path="/showcase/sold/:id"
            element={<SoldDesign />}
          />
        </Routes>

      </main>

      <Footer />
    </div>
  )
}

export default App
