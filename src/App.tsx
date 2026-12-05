import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import CTA from './components/CTA'
import SeoContent from './components/SeoContent'
import HowItWorks from './components/HowItWorks'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero /><Services /><About /><CTA /><HowItWorks /><Reviews /><SeoContent /><Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
