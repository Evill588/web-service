import './App.css'
import { Contact } from './ui_sections/contact'
import { Footer } from './ui_sections/footer'
import { FQ } from './ui_sections/fq'
import Hero from './ui_sections/hero'
import NavBar from './ui_sections/nav'
import Pricing from './ui_sections/pricing'


// Tout les textes sont exporté dans le fichier constantes.ts et importé dans chaque composants 

// Lis bien le fichier constantes.ts

// Dans le index.css   il y a quelque class qui sont juste des racourcis pour le Flex-box repetitif
// Ex: flex-center, flex-between, col-center

function App() {

  return (
    <>
    <NavBar />
    <main className="text-slate-600">
      <Hero />
      <Pricing />
      <FQ />
      <Contact />
    </main>
    <Footer />
    </>
  )
}

export default App

