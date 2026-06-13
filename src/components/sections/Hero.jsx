import React from 'react'
import { motion } from 'framer-motion'
import { PhoneCall, ArrowDown } from 'lucide-react'
import { heroContent, contactDetails } from '../../data/content'

// Import images for hero cards
import platBeninois from '../../assets/images/plat_beninois.webp'
import amiwoPoulet from '../../assets/images/amiwo_poulet.webp'
import platAfricain from '../../assets/images/plat_africain.webp'
import platEuropeen from '../../assets/images/plat_europeen.webp'
import patisserie from '../../assets/images/patisserie.webp'
import jusLocal from '../../assets/images/jus_local.webp'

export default function Hero() {
  // Keep only heroCardsCol1 for mobile scroll
  const heroCardsCol1 = [
    { name: 'Amiwo Poulet', label: 'Plat béninois', image: amiwoPoulet },
    { name: 'Riz Gras Thiébou', label: 'Plat africain', image: platAfricain },
    { name: 'Saumon Rôti', label: 'Plat européen', image: platEuropeen },
    { name: 'Tartelette Fruits', label: 'Pâtisserie', image: patisserie },
  ]

  // Text animation variables
  const sloganText = heroContent.slogan
  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 1.4
      }
    }
  }
  const letter = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  }

  return (
    <section id="accueil" className="relative w-full min-h-screen bg-cream-light flex items-center pt-24 pb-16 overflow-hidden transition-colors duration-300">
      {/* Background Gradients with Smooth Transition */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFF8F0] via-[#FFF6E9] to-[#FFEBD6] opacity-100 dark:opacity-0 transition-opacity duration-500 pointer-events-none z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#121212] via-[#171111] to-[#251212] opacity-0 dark:opacity-100 transition-opacity duration-500 pointer-events-none z-[1]" />

      {/* Watercolor Paint Strokes Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-[2] opacity-80">
        {/* Left Paint Stroke (behind title) */}
        <svg className="absolute top-[10%] left-[-10%] w-[600px] h-[500px] text-[#EBDCCB] dark:text-[#281c1c] opacity-35 dark:opacity-40 blur-[50px]" viewBox="0 0 100 100" fill="currentColor">
          <path d="M 10 30 Q 30 15 70 30 T 90 70 Q 70 85 30 70 Z" />
        </svg>
        {/* Right Paint Stroke (behind cards) */}
        <svg className="absolute bottom-[5%] right-[-15%] w-[700px] h-[600px] text-[#E5D2BE] dark:text-[#2E1E1E] opacity-40 dark:opacity-45 blur-[60px]" viewBox="0 0 100 100" fill="currentColor">
          <path d="M 20 40 Q 50 10 80 45 T 75 80 Q 40 95 15 70 Z" />
        </svg>
      </div>

      {/* Left Wire Mesh Grid */}
      <div className="absolute left-0 top-0 h-full w-[180px] opacity-[0.08] dark:opacity-[0.05] pointer-events-none select-none z-[3]">
        <svg className="w-full h-full text-red-primary dark:text-gold" fill="none">
          <defs>
            <pattern id="mesh-grid" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M 0 10 L 40 10 M 10 0 L 10 40" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mesh-grid)" />
        </svg>
      </div>

      {/* Right Wire Mesh Grid */}
      <div className="absolute right-0 top-0 h-full w-[180px] opacity-[0.08] dark:opacity-[0.05] pointer-events-none select-none z-[3]">
        <svg className="w-full h-full text-red-primary dark:text-gold" fill="none">
          <rect width="100%" height="100%" fill="url(#mesh-grid)" />
        </svg>
      </div>

      {/* Floating Red Chili Pepper (Bottom Left) */}
      <motion.div
        className="absolute bottom-[-15px] left-[-30px] w-40 h-40 md:w-48 md:h-48 pointer-events-none select-none z-20"
        style={{ rotate: 15 }}
        animate={{ 
          y: [0, -6, 0],
          rotate: [15, 18, 15]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg className="w-full h-full drop-shadow-2xl" viewBox="0 0 100 100" fill="none">
          <ellipse cx="48" cy="88" rx="28" ry="5" fill="black" opacity="0.12" filter="blur(4px)" />
          <defs>
            <linearGradient id="chili-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A30000" />
              <stop offset="30%" stopColor="#C80000" />
              <stop offset="70%" stopColor="#E60000" />
              <stop offset="100%" stopColor="#800000" />
            </linearGradient>
            <linearGradient id="stem-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3F6212" />
              <stop offset="100%" stopColor="#1E3F20" />
            </linearGradient>
          </defs>
          <path 
            d="M 12 40 C 20 52, 38 78, 62 82 C 78 84, 88 78, 86 65 C 84 52, 70 38, 55 30 C 40 22, 22 25, 12 40 Z" 
            fill="url(#chili-grad)" 
          />
          <path 
            d="M 22 41 C 28 48, 45 68, 60 70 C 65 71, 70 70, 71 66 C 72 62, 60 48, 48 38" 
            stroke="#FFAAAA" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            opacity="0.35" 
          />
          <path 
            d="M 14 42 C 12 38, 10 32, 14 26 C 18 20, 24 24, 22 30 C 20 35, 17 38, 14 42 Z" 
            fill="url(#stem-grad)" 
          />
        </svg>
      </motion.div>

      {/* Floating Mint Leaf 1 (Left-Center) */}
      <motion.div
        className="absolute top-[45%] left-[30%] w-10 h-10 pointer-events-none select-none z-20 hidden lg:block"
        style={{ rotate: -25 }}
        animate={{ 
          y: [0, -8, 0],
          rotate: [-25, -20, -25]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <svg className="w-full h-full drop-shadow-md" viewBox="0 0 100 100" fill="none">
          <defs>
            <linearGradient id="mint-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#166534" />
            </linearGradient>
          </defs>
          <path d="M 50 10 C 70 30, 80 50, 50 90 C 20 50, 30 30, 50 10 Z" fill="url(#mint-grad)" />
          <path d="M 50 10 C 50 30, 50 70, 50 90" stroke="#14532D" strokeWidth="2" opacity="0.4" />
          <path d="M 50 35 Q 65 40 70 35 M 50 50 Q 65 55 68 50" stroke="#14532D" strokeWidth="1.5" opacity="0.3" />
          <path d="M 50 35 Q 35 40 30 35 M 50 50 Q 35 55 32 50" stroke="#14532D" strokeWidth="1.5" opacity="0.3" />
        </svg>
      </motion.div>

      {/* Floating Mint Leaf 2 (Right-Top) */}
      <motion.div
        className="absolute top-[8%] right-[2%] w-12 h-12 pointer-events-none select-none z-20"
        style={{ rotate: 45 }}
        animate={{ 
          y: [0, -7, 0],
          rotate: [45, 52, 45]
        }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <svg className="w-full h-full drop-shadow-lg" viewBox="0 0 100 100" fill="none">
          <path d="M 50 10 C 70 30, 80 50, 50 90 C 20 50, 30 30, 50 10 Z" fill="url(#mint-grad)" />
          <path d="M 50 10 C 50 30, 50 70, 50 90" stroke="#14532D" strokeWidth="2" opacity="0.4" />
        </svg>
      </motion.div>

      {/* Floating Star Anise (Badiane) */}
      <motion.div
        className="absolute top-[18%] right-[38%] w-8 h-8 pointer-events-none select-none z-20 hidden lg:block"
        style={{ rotate: 12 }}
        animate={{ 
          y: [0, -5, 0],
          rotate: [12, 8, 12]
        }}
        transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      >
        <svg className="w-full h-full drop-shadow-md" viewBox="0 0 100 100" fill="#78350F">
          <path d="M 50 50 C 45 35, 45 20, 50 5 C 55 20, 55 35, 50 50 Z" />
          <path d="M 50 50 C 58 38, 68 28, 82 18 C 72 28, 62 38, 50 50 Z" />
          <path d="M 50 50 C 65 45, 80 45, 95 50 C 80 55, 65 55, 50 50 Z" />
          <path d="M 50 50 C 58 62, 68 72, 82 82 C 72 72, 62 62, 50 50 Z" />
          <path d="M 50 50 C 45 65, 45 80, 50 95 C 55 80, 55 65, 50 50 Z" />
          <path d="M 50 50 C 42 62, 32 72, 18 82 C 28 72, 38 62, 50 50 Z" />
          <path d="M 50 50 C 35 45, 20 45, 5 50 C 20 55, 35 55, 50 50 Z" />
          <path d="M 50 50 C 42 38, 32 28, 18 18 C 28 28, 38 38, 50 50 Z" />
          <circle cx="50" cy="50" r="7" fill="#451A03" />
        </svg>
      </motion.div>

      {/* Floating Red Berries */}
      <motion.div
        className="absolute top-[25%] right-[44%] w-2.5 h-2.5 bg-[#B91C1C] rounded-full shadow-sm pointer-events-none select-none z-20 hidden lg:block"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />
      <motion.div
        className="absolute top-[35%] right-[5%] w-2 h-2 bg-[#B91C1C] rounded-full shadow-sm pointer-events-none select-none z-20 hidden lg:block"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      />

      {/* Bottom Fork & Spoon Separator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-4 text-red-primary/10 dark:text-gold/15 pointer-events-none select-none z-20">
        <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-current" />
        <div className="flex items-center gap-1">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-8.03C11.34 12.84 13 11.12 13 9V2h-2v7zM16 2v8h2v12h2.5V2h-4.5z" />
          </svg>
        </div>
        <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-current" />
      </div>

      {/* 1. Opening bordeaux curtain animation */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'top', background: '#8B0000', position: 'fixed', inset: 0, zIndex: 100 }}
      />

      {/* Background shapes for depth */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-gold/5 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Column — Text Info */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 1.4, ease: "easeOut" }}
          className="flex flex-col text-left max-w-xl md:max-w-none"
        >
          {/* Main Title - Assounlé Délices */}
          <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-red-primary tracking-wide leading-tight">
            Assounlé Délices
          </h1>

          {/* Slogan Animated Letter-by-Letter */}
          <motion.h2
            variants={sentence}
            initial="hidden"
            animate="visible"
            className="font-dancing text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gold mt-4 sm:mt-6 flex flex-wrap gap-x-2 leading-relaxed"
          >
            {sloganText.split(" ").map((word, wordIndex) => (
              <span key={wordIndex} className="inline-flex overflow-hidden">
                {word.split("").map((char, charIndex) => (
                  <motion.span key={charIndex} variants={letter} className="inline-block">
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h2>

          <p className="mt-6 font-lato text-base md:text-lg text-text-muted leading-relaxed font-light">
            {heroContent.subtitle}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href={contactDetails.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-primary hover:bg-red-light text-white font-lato font-bold py-3.5 px-8 rounded-full shadow-lg hover:shadow-red-primary/20 transition-all duration-300 flex items-center justify-center gap-2 border border-red-light/20 active:scale-95"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.978L2 22l5.177-1.356A9.927 9.927 0 0 0 12.01 22c5.508 0 9.99-4.478 9.99-9.986 0-5.508-4.485-9.985-9.988-9.985zm4.847 14.195c-.218.614-1.258 1.203-1.738 1.251-.433.043-.999.068-1.611-.127-.375-.119-.854-.282-1.464-.543-2.585-1.109-4.249-3.727-4.377-3.896-.13-.171-1.05-1.397-1.05-2.665 0-1.267.66-1.892.894-2.147.234-.255.51-.318.68-.318.17 0 .341.002.489.009.155.008.363-.058.568.441.21.512.72 1.745.782 1.87.064.126.106.273.021.441-.085.17-.13.273-.255.424-.128.152-.268.34-.383.456-.13.13-.264.27-.113.528.15.257.666 1.096 1.428 1.774.98.874 1.8.145 2.055 1.264.254.12.51.272.766.398.255.125.39.064.536-.102.146-.166.638-.744.808-1.001.17-.255.34-.213.574-.127.234.086 1.488.702 1.743.83.255.128.425.191.489.3.064.108.064.622-.154 1.236z" />
              </svg>
              <span>{heroContent.ctaPrimary}</span>
            </a>
            
            <a
              href="#menu"
              className="border-2 border-red-primary/20 hover:border-red-primary text-red-primary hover:bg-red-primary/5 font-lato font-bold py-3 px-8 rounded-full transition-all duration-300 flex items-center justify-center gap-2 active:scale-95"
            >
              <span>{heroContent.ctaSecondary}</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>

          {/* Mobile Scrolling Row (visible only on mobile, hidden on md/desktop) */}
          <div className="flex md:hidden flex-col mt-10 w-full overflow-hidden relative">
            <span className="font-dancing text-gold text-lg font-bold mb-3 block">
              Aperçu de nos délices ➔
            </span>
            <div 
              className="flex gap-4 overflow-x-auto pb-4 w-full snap-x scroll-smooth" 
              style={{ 
                scrollbarWidth: 'none', 
                WebkitOverflowScrolling: 'touch' 
              }}
            >
              {heroCardsCol1.map((item, idx) => (
                <div 
                  key={`mobile-card-${idx}`}
                  className="w-[125px] h-[205px] rounded-[24px] p-2 bg-white border border-white/10 shadow-lg shrink-0 snap-center flex flex-col justify-between"
                >
                  <div className="w-full h-[120px] rounded-[16px] overflow-hidden relative bg-cream-dark">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col text-left px-1.5 pb-1 pt-1">
                    <h4 className="text-text-dark text-[11px] font-playfair font-bold leading-snug truncate">
                      {item.name}
                    </h4>
                    <span className="text-[8px] text-gold font-bold tracking-wider uppercase mt-0.5">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column — Composition of Floating Cards (hidden on mobile) */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 1.6, ease: "easeOut" }}
          className="hidden md:block h-[550px] lg:h-[650px] w-full relative overflow-hidden cards-container select-none"
        >
          {/* Card 3: Haut Droite (Tartelette Fruits) */}
          <motion.div
            className="absolute w-[180px] h-[180px] top-[2%] right-[4%] lg:right-[8%] z-5 rounded-[26px] shadow-lg p-3.5 flex flex-col justify-between"
            style={{ 
              rotate: -2, 
              background: 'linear-gradient(135deg, #f7e8ff, #cf8cff)'
            }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <div className="w-full h-full rounded-[20px] overflow-hidden bg-white/40">
              <img
                src={patisserie}
                alt="Tartelette Fruits"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 7: Bas Droite (Entremets Chocolat) */}
          <motion.div
            className="absolute w-[140px] h-[140px] bottom-[6%] right-[8%] lg:right-[10%] z-8 rounded-[20px] shadow-md p-3 flex flex-col justify-between"
            style={{ 
              rotate: 5, 
              background: 'linear-gradient(180deg, #f8f8f8, #e8e8e8)'
            }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          >
            <div className="w-full h-full rounded-[14px] overflow-hidden bg-white/40">
              <img
                src={patisserie}
                alt="Entremets Chocolat"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 2: Haut Gauche (Riz Gras Thiébou) */}
          <motion.div
            className="absolute w-[210px] h-[250px] top-[4%] left-[4%] lg:left-[8%] z-10 rounded-[24px] shadow-xl p-4 flex flex-col justify-between"
            style={{ 
              rotate: -6, 
              background: 'linear-gradient(135deg, #e8f4ef, #d9ebe5)',
              opacity: 0.85
            }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <div className="w-full h-full rounded-[18px] overflow-hidden bg-white/40">
              <img
                src={platAfricain}
                alt="Riz Gras Thiébou"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 4: Milieu Gauche (Saumon Rôti) */}
          <motion.div
            className="absolute w-[170px] h-[210px] top-[40%] left-[2%] lg:left-[5%] z-15 rounded-[24px] shadow-lg p-3.5 flex flex-col justify-between"
            style={{ 
              rotate: -7, 
              background: 'linear-gradient(180deg, #dff2fb, #97c8e8)'
            }}
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          >
            <div className="w-full h-full rounded-[18px] overflow-hidden bg-white/40">
              <img
                src={platEuropeen}
                alt="Saumon Rôti"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 5: Milieu Droite (Jus Local) */}
          <motion.div
            className="absolute w-[180px] h-[280px] top-[28%] right-[2%] lg:right-[5%] z-20 rounded-[28px] shadow-xl p-4 flex flex-col justify-between"
            style={{ 
              rotate: -3, 
              background: 'linear-gradient(180deg, #f4f0f1, #a98a97)'
            }}
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          >
            <div className="w-full h-full rounded-[20px] overflow-hidden bg-white/40">
              <img
                src={jusLocal}
                alt="Jus Local"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 6: Bas Centre (Atassi Complet) */}
          <motion.div
            className="absolute w-[190px] h-[260px] bottom-[4%] left-[16%] lg:left-[20%] z-25 rounded-[26px] shadow-xl p-4 flex flex-col justify-between"
            style={{ 
              rotate: -4, 
              background: 'linear-gradient(180deg, #ffbd84, #d97a43)'
            }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          >
            <div className="w-full h-full rounded-[18px] overflow-hidden bg-white/40">
              <img
                src={platBeninois}
                alt="Atassi Complet"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 1: Grande Carte Centrale (Amiwo Poulet) */}
          <motion.div
            className="absolute w-[260px] h-[420px] top-[15%] left-[28%] lg:left-[32%] z-30 rounded-[32px] bg-white border border-cream-dark/30 shadow-2xl p-6 flex flex-col justify-between transition-colors duration-300"
            style={{ rotate: -8 }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-full h-[270px] rounded-[22px] overflow-hidden bg-cream-dark relative transition-colors duration-300">
              <img
                src={amiwoPoulet}
                alt="Amiwo Poulet"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col text-left mt-3">
              <h4 className="text-red-primary text-xl font-playfair font-bold leading-tight">
                Amiwo Poulet
              </h4>
              <span className="text-[10px] text-gold font-bold tracking-wider uppercase mt-1">
                Plat Béninois
              </span>
            </div>
          </motion.div>

          {/* Fog overlay/voile atmosphérique */}
          <div 
            className="absolute inset-x-0 bottom-0 h-48 pointer-events-none z-[35] transition-colors duration-300"
            style={{
              background: 'radial-gradient(100% 100% at 50% 100%, rgb(var(--cream)) 0%, rgba(var(--cream), 0.7) 40%, rgba(var(--cream), 0) 100%)'
            }}
          />
        </motion.div>

      </div>
    </section>
  )
}
