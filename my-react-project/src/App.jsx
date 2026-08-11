import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/pages/About'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Hero/>
      <About/>
    </div>
  )
}

export default App