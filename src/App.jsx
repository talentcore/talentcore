import './index.css'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import SocialProof from './components/SocialProof'
import FeatureBlocks from './components/FeatureBlocks'
import BentoGrid from './components/BentoGrid'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <SocialProof />
        <FeatureBlocks />
        <BentoGrid />
      </main>
      <Footer />
    </div>
  )
}

export default App
