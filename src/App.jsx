import NavBar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import { ScrollTrigger } from "gsap/ScrollTrigger"
import gsap from "gsap"
import MessageSection from './sections/MessageSection'

gsap.registerPlugin(ScrollTrigger)

const App = () => {
  return (
    <main>
        <NavBar />
        <HeroSection />
        <MessageSection />
        <div className='h-dvh border border-red-500'></div>
    </main>
  )
}

export default App
