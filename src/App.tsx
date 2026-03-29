import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { MenuSection } from './components/MenuSection'
import { ReservationSection } from './components/ReservationSection'
import { ChefSection } from './components/ChefSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <HeroSection />
        <MenuSection />
        <ReservationSection />
        <ChefSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
