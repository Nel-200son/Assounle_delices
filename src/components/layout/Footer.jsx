import React from 'react'
import { Facebook, Instagram, MapPin, Phone } from 'lucide-react'
import { navigation, contactDetails, heroContent } from '../../data/content'
import logoImg from '../../assets/logo.png'

export default function Footer() {
  const Logo = () => (
    <div className="flex flex-col items-center gap-2 group cursor-default">
      <img
        src={logoImg}
        alt="Assounlé Délices Logo"
        className="w-12 h-12 object-cover rounded-2xl border border-gold/60 shadow-lg transition-all duration-300 group-hover:scale-105"
      />
      <div className="flex flex-col items-center mt-1">
        <span className="font-playfair font-bold text-xl text-pure-white tracking-widest uppercase">
          Assounlé
        </span>
        <span className="font-dancing text-gold text-2xl font-bold leading-none mt-1">
          {heroContent.slogan}
        </span>
      </div>
    </div>
  )

  return (
    <footer className="bg-red-dark text-pure-white pt-16 pb-8 border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">
        {/* Logo and Slogan */}
        <Logo />

        {/* Navigation Quick Links */}
        <ul className="flex flex-wrap justify-center gap-6 md:gap-10 font-lato text-sm font-semibold tracking-wider my-10 max-w-2xl text-center">
          {navigation.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="hover:text-gold transition-colors duration-300 relative py-1"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Contact Info (Location, Phone, WhatsApp) */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 text-sm font-lato text-pure-white/80 mb-10 text-center md:text-left">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-gold shrink-0" />
            <span>{contactDetails.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-gold shrink-0" />
            <a href={`tel:${contactDetails.phone.replace(/\s+/g, '')}`} className="hover:text-gold transition-colors duration-300">
              {contactDetails.phone}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-gold fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.978L2 22l5.177-1.356A9.927 9.927 0 0 0 12.01 22c5.508 0 9.99-4.478 9.99-9.986 0-5.508-4.485-9.985-9.988-9.985zm4.847 14.195c-.218.614-1.258 1.203-1.738 1.251-.433.043-.999.068-1.611-.127-.375-.119-.854-.282-1.464-.543-2.585-1.109-4.249-3.727-4.377-3.896-.13-.171-1.05-1.397-1.05-2.665 0-1.267.66-1.892.894-2.147.234-.255.51-.318.68-.318.17 0 .341.002.489.009.155.008.363-.058.568.441.21.512.72 1.745.782 1.87.064.126.106.273.021.441-.085.17-.13.273-.255.424-.128.152-.268.34-.383.456-.13.13-.264.27-.113.528.15.257.666 1.096 1.428 1.774.98.874 1.8.145 2.055 1.264.254.12.51.272.766.398.255.125.39.064.536-.102.146-.166.638-.744.808-1.001.17-.255.34-.213.574-.127.234.086 1.488.702 1.743.83.255.128.425.191.489.3.064.108.064.622-.154 1.236z" />
            </svg>
            <a href={contactDetails.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors duration-300">
              WhatsApp Direct
            </a>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="flex gap-5 mb-12">
          <a
            href={contactDetails.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full border border-pure-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300 hover:scale-110 bg-pure-white/5"
            aria-label="Suivez-nous sur Facebook"
          >
            <Facebook className="w-5 h-5" />
          </a>
          <a
            href={contactDetails.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full border border-pure-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300 hover:scale-110 bg-pure-white/5"
            aria-label="Suivez-nous sur Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
        </div>

        {/* Decorative Divider */}
        <div className="w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-pure-white/10 to-transparent mb-8" />

        {/* Copyright */}
        <div className="text-center font-lato text-xs text-pure-white/40 tracking-wider">
          <p>© {new Date().getFullYear()} Assounlé Délices. Tous droits réservés.</p>
          <p className="mt-1">Conçu avec amour au Bénin. Par une Cheffe passionnée.</p>
        </div>
      </div>
    </footer>
  )
}
