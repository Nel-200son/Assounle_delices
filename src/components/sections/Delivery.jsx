import React from 'react'
import { motion } from 'framer-motion'
import { Bike, Sparkles } from 'lucide-react'
import { deliveryContent } from '../../data/content'
import RedDivider from '../ui/RedDivider'

export default function Delivery() {
  return (
    <section className="py-20 bg-cream-light relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-dancing text-gold text-2xl md:text-3xl font-bold block mb-2">
            Fraîcheur & Célébrations
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-red-primary mb-4">
            Chez Vous ou Pour Vos Événements
          </h2>
          <RedDivider />
        </div>

        {/* 2 Cards side-by-side sliding from opposite directions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          {deliveryContent.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.15 }}
              className="bg-white rounded-3xl p-8 md:p-10 border border-red-primary/5 shadow-xl hover:shadow-2xl hover:shadow-red-primary/5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header Icon & Badge */}
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 bg-cream rounded-2xl flex items-center justify-center text-red-primary border border-red-primary/5 transition-colors duration-300 group-hover:bg-red-primary group-hover:text-white">
                    {index === 0 ? <Bike className="w-7 h-7" /> : <Sparkles className="w-7 h-7" />}
                  </div>
                  <span className="bg-gold/15 text-gold-DEFAULT font-bold text-[10px] md:text-xs px-3.5 py-1 rounded-full uppercase tracking-wider">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-playfair text-xl md:text-2xl font-bold text-red-primary mb-4 leading-tight">
                  {item.title}
                </h3>
                
                <p className="font-lato text-text-muted text-sm md:text-base leading-relaxed font-light mb-8">
                  {item.description}
                </p>
              </div>

              {/* Call to action */}
              <div className="pt-6 border-t border-cream-dark/40 transition-colors duration-300">
                <a
                  href={`https://wa.me/2290155000000?text=${encodeURIComponent(`Bonjour Assounlé Délices, je suis intéressé par le service : "${item.title}"`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-lato font-bold text-sm text-red-primary hover:text-gold transition-colors duration-200"
                >
                  <span>Nous contacter pour ce service</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
