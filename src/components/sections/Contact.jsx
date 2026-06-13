import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Send, Check } from 'lucide-react'
import { contactDetails } from '../../data/content'
import RedDivider from '../ui/RedDivider'

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    orderType: 'Repas',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error for this field as the user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const tempErrors = {}
    if (!formData.fullName.trim()) {
      tempErrors.fullName = "Le nom et prénom sont requis."
    }
    if (!formData.email.trim()) {
      tempErrors.email = "L'adresse email est requise."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "L'adresse email est invalide."
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = "Le numéro de téléphone est requis."
    }
    if (!formData.message.trim()) {
      tempErrors.message = "Le message est requis pour préciser vos besoins."
    }

    setErrors(tempErrors)
    return Object.keys(tempErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validate()) {
      setSubmitted(true)
      
      // Form message for WhatsApp
      const formattedMessage = `Bonjour Assounlé Délices,\n\n` +
        `Nouvelle commande/demande depuis le site web :\n` +
        `• Nom : ${formData.fullName}\n` +
        `• Email : ${formData.email}\n` +
        `• Tél : ${formData.phone}\n` +
        `• Type : ${formData.orderType}\n` +
        `• Message : ${formData.message}`
      
      // Redirect URL
      const whatsappUrl = `https://wa.me/${contactDetails.whatsappNumber}?text=${encodeURIComponent(formattedMessage)}`
      
      // Delay open slightly so the user sees the success state
      setTimeout(() => {
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
        // Reset form
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          orderType: 'Repas',
          message: ''
        })
        setSubmitted(false)
      }, 1500)
    }
  }

  return (
    <section id="contact" className="py-20 bg-red-primary dark:bg-red-dark text-pure-white relative overflow-hidden transition-colors duration-300">
      {/* WhatsApp pulse animation injection */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulseGreen {
          0%, 100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5); }
          50% { box-shadow: 0 0 0 14px rgba(37, 211, 102, 0); }
        }
        .animate-pulse-green {
          animation: pulseGreen 2s ease-in-out infinite;
        }
      `}} />

      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-red-light/35 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-dancing text-gold text-2xl md:text-3xl font-bold block mb-2">
            Nous Contacter
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-pure-white mb-4">
            Passez Votre Commande
          </h2>
          {/* Custom white/gold divider since we are on red background */}
          <div className="flex items-center justify-center my-8 w-full max-w-md mx-auto">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/40 to-white" />
            <div className="mx-4 text-gold flex items-center">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7z"/>
              </svg>
            </div>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-white via-white/40 to-transparent" />
          </div>
        </div>

        {/* 2 Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Column — Contact Info */}
          <div className="flex flex-col text-left">
            <h3 className="font-playfair text-2xl md:text-3xl font-bold text-gold mb-6">
              Assounlé Délices à votre écoute
            </h3>
            <p className="font-lato text-pure-white/80 text-sm md:text-base leading-relaxed font-light mb-8 max-w-md">
              Que ce soit pour réserver un service traiteur, vous inscrire à notre prochaine session de formation cuisine/pâtisserie, commander un repas ou acheter des ustensiles, contactez-nous directement.
            </p>

            {/* Info details */}
            <div className="space-y-6 mb-10 font-lato">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-gold border border-white/10 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-gold">Localisation</h4>
                  <p className="text-sm mt-1">{contactDetails.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-gold border border-white/10 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-gold">Téléphone & Mobile</h4>
                  <a href={`tel:${contactDetails.phone.replace(/\s+/g, '')}`} className="text-sm mt-1 hover:text-gold transition-colors block">
                    {contactDetails.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-gold border border-white/10 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-wider text-gold">Horaires de service</h4>
                  <div className="space-y-1 mt-1 text-sm text-pure-white/90">
                    {contactDetails.hours.map((h, i) => (
                      <p key={i}>
                        <span className="font-semibold text-pure-white">{h.days} :</span> {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Button - Pulse green in loop */}
            <div className="mt-4">
              <a
                href={contactDetails.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba59] text-white font-lato font-bold py-4 px-8 rounded-2xl shadow-lg transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-max uppercase tracking-wider text-xs animate-pulse-green focus:outline-none"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.978L2 22l5.177-1.356A9.927 9.927 0 0 0 12.01 22c5.508 0 9.99-4.478 9.99-9.986 0-5.508-4.485-9.985-9.988-9.985zm4.847 14.195c-.218.614-1.258 1.203-1.738 1.251-.433.043-.999.068-1.611-.127-.375-.119-.854-.282-1.464-.543-2.585-1.109-4.249-3.727-4.377-3.896-.13-.171-1.05-1.397-1.05-2.665 0-1.267.66-1.892.894-2.147.234-.255.51-.318.68-.318.17 0 .341.002.489.009.155.008.363-.058.568.441.21.512.72 1.745.782 1.87.064.126.106.273.021.441-.085.17-.13.273-.255.424-.128.152-.268.34-.383.456-.13.13-.264.27-.113.528.15.257.666 1.096 1.428 1.774.98.874 1.8.145 2.055 1.264.254.12.51.272.766.398.255.125.39.064.536-.102.146-.166.638-.744.808-1.001.17-.255.34-.213.574-.127.234.086 1.488.702 1.743.83.255.128.425.191.489.3.064.108.064.622-.154 1.236z" />
                </svg>
                <span>Nous écrire sur WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column — Form */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl text-text-dark border border-cream-dark/30 w-full relative transition-colors duration-300">
            
            {submitted ? (
              // Success Screen
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-16 h-16 bg-[#25D366]/15 rounded-full flex items-center justify-center text-[#25D366] mb-6 border border-[#25D366]/20">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="font-playfair text-xl md:text-2xl font-bold text-red-primary mb-2">
                  Demande validée !
                </h4>
                <p className="font-lato text-text-muted text-sm max-w-sm mb-4 leading-relaxed">
                  Votre message a été enregistré avec succès. Vous allez être redirigé vers WhatsApp pour finaliser la commande.
                </p>
                <span className="text-xs text-gold font-semibold animate-pulse">
                  Redirection en cours...
                </span>
              </motion.div>
            ) : (
              // Standard Form
              <form onSubmit={handleSubmit} className="space-y-6 font-lato">
                <h3 className="font-playfair text-xl md:text-2xl font-bold text-red-primary mb-2 border-b border-cream-dark/40 pb-4">
                  Envoyer un message
                </h3>

                {/* Name */}
                <div className="flex flex-col text-left">
                  <label htmlFor="fullName" className="text-xs font-bold text-text-dark uppercase tracking-wider mb-2">
                    Prénom & Nom *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`bg-cream-light text-text-dark border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-red-primary transition-all ${
                      errors.fullName ? 'border-red-500' : 'border-cream-dark/60'
                    }`}
                    placeholder="Votre prénom et nom"
                  />
                  {errors.fullName && (
                    <span className="text-xs text-red-500 font-semibold mt-1.5">{errors.fullName}</span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="flex flex-col text-left">
                    <label htmlFor="email" className="text-xs font-bold text-text-dark uppercase tracking-wider mb-2">
                      Adresse Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`bg-cream-light text-text-dark border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-red-primary transition-all ${
                        errors.email ? 'border-red-500' : 'border-cream-dark/60'
                      }`}
                      placeholder="exemple@email.com"
                    />
                    {errors.email && (
                      <span className="text-xs text-red-500 font-semibold mt-1.5">{errors.email}</span>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col text-left">
                    <label htmlFor="phone" className="text-xs font-bold text-text-dark uppercase tracking-wider mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`bg-cream-light text-text-dark border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-red-primary transition-all ${
                        errors.phone ? 'border-red-500' : 'border-cream-dark/60'
                      }`}
                      placeholder="+229 XX XX XX XX"
                    />
                    {errors.phone && (
                      <span className="text-xs text-red-500 font-semibold mt-1.5">{errors.phone}</span>
                    )}
                  </div>
                </div>

                {/* Type of order */}
                <div className="flex flex-col text-left">
                  <label htmlFor="orderType" className="text-xs font-bold text-text-dark uppercase tracking-wider mb-2">
                    Type de Commande / Demande *
                  </label>
                  <select
                    id="orderType"
                    name="orderType"
                    value={formData.orderType}
                    onChange={handleChange}
                    className="bg-cream-light border border-cream-dark/60 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-red-primary cursor-pointer text-text-dark font-medium"
                  >
                    <option value="Repas">Commande de Repas / Plats</option>
                    <option value="Formation">Formation en Cuisine & Pâtisserie</option>
                    <option value="Ustensiles">Achat d'Ustensiles</option>
                    <option value="Traiteur">Service Traiteur Événementiel</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col text-left">
                  <label htmlFor="message" className="text-xs font-bold text-text-dark uppercase tracking-wider mb-2">
                    Message / Besoins spécifiques *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className={`bg-cream-light text-text-dark border rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-red-primary transition-all resize-none ${
                      errors.message ? 'border-red-500' : 'border-cream-dark/60'
                    }`}
                    placeholder="Précisez votre demande (Plats voulus, dates d'événements, ustensiles à acheter...)"
                  />
                  {errors.message && (
                    <span className="text-xs text-red-500 font-semibold mt-1.5">{errors.message}</span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="bg-red-primary hover:bg-red-light text-white hover:text-white font-lato font-bold py-3.5 px-6 rounded-xl shadow-lg border border-red-light/20 w-full transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-widest text-xs active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  <span>Envoyer ma demande</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  )
}
