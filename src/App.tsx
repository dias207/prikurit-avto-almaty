import { useEffect } from 'react'
import { CONFIG } from './config'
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
  // Schema.org LocalBusiness — берёт данные из config.ts
  useEffect(() => {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.text = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'AutoRepair', name: 'Прикурить Авто Алматы',
      description: 'Выездная помощь при разряженном аккумуляторе: запуск, зарядка, замена АКБ, автоэлектрик.',
      url: CONFIG.siteUrl, telephone: CONFIG.phoneRaw, areaServed: { '@type': 'City', name: 'Алматы и область' },
      address: { '@type': 'PostalAddress', addressLocality: 'Алматы', addressCountry: 'KZ' },
      openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens: '00:00', closes: '23:59' }
    })
    document.head.appendChild(el)
    return () => { el.remove() }
  }, [])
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
