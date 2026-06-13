import React from 'react'
import { statsList } from '../../data/content'
import { AnimatedCounter } from './Chef'

export default function Stats() {
  return (
    <section className="py-16 bg-red-primary dark:bg-red-dark text-pure-white relative overflow-hidden transition-colors duration-300">
      {/* Decorative subtle background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-light/25 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
          {statsList.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-4 border border-white/5 rounded-3xl bg-white/5 backdrop-blur-[2px]"
            >
              {/* Statistic big value */}
              <span className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-gold mb-3 drop-shadow-sm flex items-center">
                <AnimatedCounter value={stat.value} />
              </span>
              
              {/* Label */}
              <span className="font-lato text-xs sm:text-sm font-medium text-pure-white/80 uppercase tracking-widest leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
