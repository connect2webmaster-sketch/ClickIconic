import Header from './Components/Header'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />

      <main>
         <Home />
      </main>

      <Footer />
    </div>
  )
}

export default App