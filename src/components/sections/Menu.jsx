import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { menuItems, menuCategories, contactDetails } from '../../data/content'
import RedDivider from '../ui/RedDivider'
// No Lucide icons needed here anymore

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('tous')

  // Filter items based on active category
  const filteredItems = activeCategory === 'tous'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory)

  const handleOrderClick = (itemName) => {
    const message = `Bonjour Assounlé Délices, je souhaite commander le plat : "${itemName}"`
    const url = `https://wa.me/${contactDetails.whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="menu" className="py-20 bg-cream-light relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
        
        {/* Section Header */}
        <span className="font-dancing text-gold text-2xl md:text-3xl font-bold block mb-2">
          Notre Menu
        </span>
        <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-red-primary mb-4">
          Nos Spécialités Gourmandes
        </h2>
        
        <RedDivider />

        <p className="max-w-2xl mx-auto font-lato text-text-muted text-base md:text-lg mb-12 font-light">
          Découvrez notre sélection raffinée de plats authentiques béninois, de classiques de la cuisine africaine et européenne, ainsi que nos douceurs sucrées et boissons locales.
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`font-lato text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-red-primary text-white shadow-md shadow-red-primary/20 scale-105'
                  : 'bg-white text-text-dark border border-cream-dark hover:border-red-primary/40 hover:bg-cream-light'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-cream-dark/30 flex flex-col justify-between group transition-colors duration-300"
              >
                {/* Image Container with Zoom & Overlay */}
                <div className="h-60 w-full overflow-hidden relative bg-cream-dark">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Category Badge */}
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-[2px] font-bold text-[10px] text-red-primary px-3 py-1 rounded-full border border-red-primary/10 tracking-wide uppercase">
                    {item.label}
                  </span>

                  {/* Bordeaux semi-transparent Hover Overlay */}
                  <div className="absolute inset-0 bg-red-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                    <h4 className="font-playfair text-xl font-bold text-white mb-2 leading-tight">
                      {item.name}
                    </h4>
                    <p className="font-lato text-cream-light/90 text-xs sm:text-sm font-light mb-4 max-w-[200px]">
                      {item.description}
                    </p>
                    <button
                      onClick={() => handleOrderClick(item.name)}
                      className="bg-gold hover:bg-white text-red-primary hover:text-red-primary font-lato font-bold text-xs py-2 px-5 rounded-full flex items-center gap-1.5 transition-all duration-300 active:scale-95"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.978L2 22l5.177-1.356A9.927 9.927 0 0 0 12.01 22c5.508 0 9.99-4.478 9.99-9.986 0-5.508-4.485-9.985-9.988-9.985zm4.847 14.195c-.218.614-1.258 1.203-1.738 1.251-.433.043-.999.068-1.611-.127-.375-.119-.854-.282-1.464-.543-2.585-1.109-4.249-3.727-4.377-3.896-.13-.171-1.05-1.397-1.05-2.665 0-1.267.66-1.892.894-2.147.234-.255.51-.318.68-.318.17 0 .341.002.489.009.155.008.363-.058.568.441.21.512.72 1.745.782 1.87.064.126.106.273.021.441-.085.17-.13.273-.255.424-.128.152-.268.34-.383.456-.13.13-.264.27-.113.528.15.257.666 1.096 1.428 1.774.98.874 1.8.145 2.055 1.264.254.12.51.272.766.398.255.125.39.064.536-.102.146-.166.638-.744.808-1.001.17-.255.34-.213.574-.127.234.086 1.488.702 1.743.83.255.128.425.191.489.3.064.108.064.622-.154 1.236z" />
                      </svg>
                      <span>Commander</span>
                    </button>
                  </div>
                </div>

                {/* Details Footer */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-playfair text-lg font-bold text-text-dark mb-2 tracking-wide leading-tight group-hover:text-red-primary transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="font-lato text-text-muted text-xs sm:text-sm leading-relaxed font-light mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-cream-dark/40 mt-auto transition-colors duration-300">
                    <span className="font-playfair text-red-primary text-lg font-bold">
                      {item.price}
                    </span>
                    <button
                      onClick={() => handleOrderClick(item.name)}
                      className="font-lato font-bold text-xs text-red-primary hover:text-gold transition-colors duration-200 flex items-center gap-1.5 focus:outline-none"
                    >
                      <span>Commander via WhatsApp</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}
