import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/pages/About'
import ServiceCard from './components/pages/ServiceCard'
import Services from './components/pages/Services'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Hero/>
      <About/>
      <Services/>
    </div>
  )
}

export default App