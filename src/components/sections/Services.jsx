import React from 'react'
import { motion } from 'framer-motion'
import { UtensilsCrossed, GraduationCap, ShoppingBag } from 'lucide-react'
import { services } from '../../data/content'
import RedDivider from '../ui/RedDivider'

const iconMap = {
  UtensilsCrossed: UtensilsCrossed,
  GraduationCap: GraduationCap,
  ShoppingBag: ShoppingBag
}

export default function Services() {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } }
  }
  
  const cardVariants = {
    hidden: { opacity: 0, y: 60, rotateX: 15 },
    visible: {
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  }

  return (
    <section id="services" className="py-20 bg-cream relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
        
        {/* Section Header */}
        <span className="font-dancing text-gold text-2xl md:text-3xl font-bold block mb-2">
          Nos Services
        </span>
        <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-red-primary mb-4">
          Nos Trois Piliers d'Excellence
        </h2>
        
        <RedDivider />

        <p className="max-w-2xl mx-auto font-lato text-text-muted text-base md:text-lg mb-16 font-light">
          Assounlé Délices est à votre service pour régaler vos papilles, vous former aux secrets culinaires, et vous équiper avec les meilleurs outils.
        </p>

        {/* Services Grid with Staggered Scroll Animation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left"
        >
          {services.map((service) => {
            const IconComponent = iconMap[service.icon]
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                className="bg-white rounded-3xl p-8 border border-red-primary/5 shadow-lg shadow-red-primary/5 hover:shadow-red-primary/10 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
              >
                <div>
                  {/* Icon Container */}
                  <div className="w-14 h-14 bg-cream rounded-2xl flex items-center justify-center text-red-primary mb-6 transition-colors duration-300 group-hover:bg-red-primary group-hover:text-white border border-red-primary/5">
                    {IconComponent && <IconComponent className="w-7 h-7" />}
                  </div>

                  <h3 className="font-playfair text-xl md:text-2xl font-bold text-red-primary mb-4">
                    {service.title}
                  </h3>

                  <p className="font-lato text-text-muted text-sm md:text-base leading-relaxed font-light mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Details list */}
                <ul className="space-y-2.5 pt-4 border-t border-cream-dark/40 font-lato text-xs sm:text-sm text-text-dark font-medium transition-colors duration-300">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}
