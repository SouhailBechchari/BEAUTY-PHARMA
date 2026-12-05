import { useEffect, useState } from "react"
import { AnimatePresence } from "framer-motion"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { Ticker } from "./components/Ticker"
import { Participer } from "./components/Participer"
import { Evenement } from "./components/Evenement"
import { Univers } from "./components/Univers"
import { Programme } from "./components/Programme"
import { Exposants } from "./components/Exposants"
import { Partenaires } from "./components/Partenaires"
import { Lieu } from "./components/Lieu"
import { Footer } from "./components/Footer"
import { RegistrationModal } from "./components/RegistrationModal"
import { Preloader } from "./components/Preloader"
import { ScrollProgress } from "./components/ui/ScrollProgress"
import { useActiveSection } from "./hooks/useActiveSection"
import type { RegistrationType } from "./data/content"

export default function App() {
  const [loading, setLoading] = useState(true)
  const [registrationType, setRegistrationType] = useState<RegistrationType | null>(null)
  const activeSection = useActiveSection()

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual"
    }
  }, [])

  const openRegistration = (type: RegistrationType) => {
    setRegistrationType(type)
  }

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <ScrollProgress />
      <Header active={activeSection} onRegister={openRegistration} />

      <main id="contenu">
        <Hero onRegister={openRegistration} />
        <Ticker />
        <Participer onRegister={openRegistration} />
        <Evenement />
        <Univers />
        <Programme onRegister={openRegistration} />
        <Exposants onRegister={openRegistration} />
        <Partenaires onRegister={openRegistration} />
        <Lieu onRegister={openRegistration} />
      </main>

      <Footer onRegister={openRegistration} />

      <RegistrationModal
        type={registrationType}
        onClose={() => setRegistrationType(null)}
        onChange={(type) => setRegistrationType(type)}
      />
    </>
  )
}
