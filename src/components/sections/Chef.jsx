import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { chefBio } from '../../data/content'
import cheffePortrait from '../../assets/images/cheffe_portrait.webp'
import RedDivider from '../ui/RedDivider'
import { Award, CheckCircle } from 'lucide-react'

// Animated Counter component
function AnimatedCounter({ value, duration = 1.5 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [count, setCount] = useState("")

  useEffect(() => {
    if (!isInView) return

    // Extract numbers from value (e.g., "200+" -> 200, "100%" -> 100)
    const numericString = value.replace(/[^0-9]/g, '')
    const target = parseInt(numericString, 10)
    
    if (isNaN(target)) {
      setCount(value)
      return
    }

    const suffix = value.replace(/[0-9]/g, '') // e.g., "+", "%"
    let startTime = null

    function animateCount(timestamp) {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      const currentCount = Math.floor(progress * target)
      setCount(`${currentCount}${suffix}`)

      if (progress < 1) {
        requestAnimationFrame(animateCount)
      }
    }

    requestAnimationFrame(animateCount)
  }, [isInView, value, duration])

  return <span ref={ref}>{count || "0"}</span>
}

export default function Chef() {
  return (
    <section id="cheffe" className="py-20 bg-cream relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-dancing text-gold text-2xl md:text-3xl font-bold block mb-2">
            {chefBio.badge}
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-red-primary mb-4">
            {chefBio.title}
          </h2>
          <RedDivider />
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column — Text content (slides from left) */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col"
          >
            <h3 className="font-playfair text-2xl md:text-3xl font-bold text-red-primary mb-4">
              {chefBio.name}
            </h3>
            
            <p className="font-lato text-text-muted text-base md:text-lg leading-relaxed font-light mb-8">
              {chefBio.description}
            </p>

            {/* Certifications list */}
            <div className="space-y-4 mb-10">
              {chefBio.certifications.map((cert, idx) => (
                <div key={idx} className="flex items-center gap-3 font-lato text-sm sm:text-base font-semibold text-text-dark">
                  <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                  <span>{cert}</span>
                </div>
              ))}
            </div>

            {/* Counter Stats removed */}
          </motion.div>

          {/* Right Column — Photo with bordeaux frame (slides from right) */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center items-center relative"
          >
            {/* Outer red decorative border frame */}
            <div className="relative w-full max-w-sm sm:max-w-md aspect-[4/5] rounded-[24px] border-2 border-red-primary p-3 bg-transparent group">
              {/* Gold accent corner decorations */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-gold -translate-x-1 -translate-y-1 rounded-tl-lg" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-gold translate-x-1 translate-y-1 rounded-br-lg" />

              {/* Photo wrapper */}
              <div className="w-full h-full rounded-[16px] overflow-hidden bg-cream-dark shadow-xl relative">
                <img
                  src={cheffePortrait}
                  alt={chefBio.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Floating badge inside image */}
                <div className="absolute bottom-4 left-4 bg-red-primary/90 backdrop-blur-[2px] border border-gold/40 text-white rounded-xl px-4 py-2 flex items-center gap-2 shadow-lg">
                  <Award className="w-5 h-5 text-gold" />
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] uppercase font-bold text-gold tracking-wider leading-none">Cheffe Certifiée</span>
                    <span className="text-xs font-bold leading-none mt-0.5">Double Diplomation</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  )
}
export { AnimatedCounter }
