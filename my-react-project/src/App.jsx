import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/pages/About'
import Services from './components/pages/Services'
import Projects from './components/pages/Projects'
import Contact from './components/pages/Contact'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Hero/>
      <About/>
      <Services/>
      <Projects/>
      <Contact/>
    </div>
  )
}

export default App