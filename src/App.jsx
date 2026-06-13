import React from 'react'
import { Helmet, HelmetProvider } from 'react-helmet-async'

// Layout & UI
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/ui/ScrollProgress'
import SectionReveal from './components/ui/SectionReveal'

// Sections
import Hero from './components/sections/Hero'
import Services from './components/sections/Services'
import Menu from './components/sections/Menu'
import Chef from './components/sections/Chef'
import Delivery from './components/sections/Delivery'
import Contact from './components/sections/Contact'

import { contactDetails } from './data/content'

export default function App() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "name": "Assounlé Délices",
    "description": "Restauration, formation cuisine & pâtisserie, vente d'ustensiles au Bénin",
    "slogan": "C'est si bon !!!",
    "url": "https://www.assounle-delices.com",
    "logo": "https://www.assounle-delices.com/logo.png",
    "image": "https://www.assounle-delices.com/og-image.jpg",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "BJ"
    },
    "servesCuisine": ["Béninoise", "Africaine", "Européenne"],
    "sameAs": [
      "https://www.facebook.com/assounledelices",
      "https://www.instagram.com/assounledelices"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Services Assounlé Délices",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Restauration & Livraison" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Formation Cuisine & Pâtisserie" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Vente Ustensiles de Cuisine" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Service Traiteur" } }
      ]
    }
  }

  return (
    <HelmetProvider>
      <div className="min-h-screen bg-cream-light text-text-dark selection:bg-red-primary selection:text-pure-white transition-colors duration-300 relative">
        <Helmet>
          <title>Assounlé Délices — Restauration, Formation Cuisine & Pâtisserie | Bénin</title>
          <meta name="description" content="Assounlé Délices, votre cheffe certifiée au Bénin. Plats béninois, africains & européens, pâtisseries, jus locaux, livraison à domicile, service traiteur et formation en cuisine." />
          <meta name="keywords" content="restauration Bénin, formation cuisine Bénin, pâtisserie Bénin, livraison repas Bénin, traiteur Bénin, Assounlé Délices, plats diététiques Bénin, cheffe certifiée Bénin" />
          <meta name="author" content="Assounlé Délices" />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href="https://www.assounle-delices.com" />

          {/* Open Graph */}
          <meta property="og:title" content="Assounlé Délices — C'est si bon !!!" />
          <meta property="og:description" content="Restauration, formation cuisine & pâtisserie, vente d'ustensiles. Par une Cheffe certifiée nationalement et internationalement." />
          <meta property="og:image" content="https://www.assounle-delices.com/og-image.jpg" />
          <meta property="og:url" content="https://www.assounle-delices.com" />
          <meta property="og:type" content="website" />
          <meta property="og:locale" content="fr_BJ" />

          {/* Twitter Card */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Assounlé Délices — C'est si bon !!!" />
          <meta name="twitter:description" content="Restauration, formation cuisine & pâtisserie au Bénin. Par une Cheffe certifiée." />

          {/* Géolocalisation */}
          <meta name="geo.region" content="BJ" />
          <meta name="geo.placename" content="Bénin" />

          {/* Schema.org Structured Data */}
          <script type="application/ld+json">
            {JSON.stringify(jsonLd)}
          </script>
        </Helmet>

        {/* Scroll Progress Bar at very top */}
        <ScrollProgress />

        {/* Header Navigation */}
        <Navbar />

        {/* Main Sections */}
        <main>
          {/* Hero Section */}
          <Hero />

          {/* Services Section */}
          <SectionReveal direction="up">
            <Services />
          </SectionReveal>

          {/* Grille de Plats (Menu) Section */}
          <SectionReveal direction="up">
            <Menu />
          </SectionReveal>

          {/* Portrait de la Cheffe Section */}
          <SectionReveal direction="up">
            <Chef />
          </SectionReveal>



          {/* Livraison & Service Traiteur Section */}
          <SectionReveal direction="up">
            <Delivery />
          </SectionReveal>

          {/* Formulaire & Contact Section */}
          <SectionReveal direction="up">
            <Contact />
          </SectionReveal>
        </main>

        {/* Footer info section */}
        <Footer />

        {/* Floating WhatsApp Bubble */}
        <a
          href={contactDetails.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full p-4 shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center group"
          aria-label="Discuter sur WhatsApp"
        >
          <span className="absolute right-16 bg-white dark:bg-neutral-800 text-text-dark dark:text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md border border-cream-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            Commander sur WhatsApp
          </span>
          <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.978L2 22l5.177-1.356A9.927 9.927 0 0 0 12.01 22c5.508 0 9.99-4.478 9.99-9.986 0-5.508-4.485-9.985-9.988-9.985zm4.847 14.195c-.218.614-1.258 1.203-1.738 1.251-.433.043-.999.068-1.611-.127-.375-.119-.854-.282-1.464-.543-2.585-1.109-4.249-3.727-4.377-3.896-.13-.171-1.05-1.397-1.05-2.665 0-1.267.66-1.892.894-2.147.234-.255.51-.318.68-.318.17 0 .341.002.489.009.155.008.363-.058.568.441.21.512.72 1.745.782 1.87.064.126.106.273.021.441-.085.17-.13.273-.255.424-.128.152-.268.34-.383.456-.13.13-.264.27-.113.528.15.257.666 1.096 1.428 1.774.98.874 1.8.145 2.055 1.264.254.12.51.272.766.398.255.125.39.064.536-.102.146-.166.638-.744.808-1.001.17-.255.34-.213.574-.127.234.086 1.488.702 1.743.83.255.128.425.191.489.3.064.108.064.622-.154 1.236z" />
          </svg>
        </a>
      </div>
    </HelmetProvider>
  )
}
