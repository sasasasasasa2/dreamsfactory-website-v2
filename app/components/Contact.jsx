'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'

import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    message: '',
    timeline: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí iría la lógica de envío del formulario
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: '',
        budget: '',
        message: '',
        timeline: ''
      })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'hello@dreamsfactory.com',
      description: 'Respuesta en menos de 2 horas'
    },
    {
      icon: Phone,
      title: 'Teléfono',
      value: '+34 900 123 456',
      description: 'Lun-Vie 9:00-18:00 CET'
    },
    {
      icon: MapPin,
      title: 'Oficina',
      value: 'Madrid, España',
      description: 'Trabajamos globalmente'
    }
  ]

  const projectTypes = [
    'Desarrollo Web Premium',
    'Aplicación Móvil',
    'Software Personalizado',
    'E-commerce Avanzado',
    'Integración de Sistemas',
    'Consultoría Técnica',
    'Otro'
  ]

  const budgetRanges = [
    '€5,000 - €15,000',
    '€15,000 - €50,000',
    '€50,000 - €100,000',
    '€100,000+',
    'Prefiero discutirlo'
  ]

  const timelines = [
    '1-2 meses',
    '3-4 meses',
    '5-6 meses',
    '6+ meses',
    'Flexible'
  ]

  return (
    <section id="contacto" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Construyamos Algo{' '}
            <span className="gold-gradient">Extraordinario</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Cada gran proyecto comienza con una conversación. Cuéntanos tu visión 
            y te mostraremos cómo hacerla realidad.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-card border border-border rounded-3xl p-8 lg:p-10">
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                Cuéntanos sobre tu proyecto
              </h3>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name and Email */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Nombre *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) = className="w-full px-3 py-2 border border-border rounded-lg"> handleInputChange('name', e.target.value)}
                        placeholder="Tu nombre completo"
                        required
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) = className="w-full px-3 py-2 border border-border rounded-lg"> handleInputChange('email', e.target.value)}
                        placeholder="tu@empresa.com"
                        required
                        className="w-full"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) = className="w-full px-3 py-2 border border-border rounded-lg"> handleInputChange('company', e.target.value)}
                      placeholder="Nombre de tu empresa"
                      className="w-full"
                    />
                  </div>

                  {/* Project Type and Budget */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Tipo de Proyecto *
                      </label>
                      <select 
                        onChange={(e) => handleInputChange('projectType', e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-lg"
                      >
                        <option value="">Selecciona el tipo</option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Presupuesto
                      </label>
                      <select 
                        onChange={(e) => handleInputChange('budget', e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-lg"
                      >
                        <option value="">Selecciona el presupuesto</option>
                        {budgetRanges.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Timeline Deseado
                    </label>
                    <select 
                      onChange={(e) => handleInputChange('timeline', e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-lg"
                    >
                      <option value="">Selecciona el timeline</option>
                      {timelines.map((timeline) => (
                        <option key={timeline} value={timeline}>
                          {timeline}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Describe tu proyecto *
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Cuéntanos más detalles sobre tu proyecto, objetivos, desafíos específicos..."
                      rows={5}
                      required
                      className="w-full px-3 py-2 border border-border rounded-lg"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    size="lg"
                    
                   className="px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
                    Enviar Consulta
                    <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
                  <h4 className="font-display text-2xl font-bold text-foreground mb-2">
                    ¡Mensaje Enviado!
                  </h4>
                  <p className="text-muted-foreground">
                    Gracias por contactarnos. Te responderemos en menos de 2 horas.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Info Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-card border border-border rounded-2xl p-6 hover-lift"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-xl">
                        <Icon className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {info.title}
                        </h4>
                        <p className="text-lg text-foreground mb-1">
                          {info.value}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-3xl p-8"
            >
              <h4 className="font-display text-xl font-bold text-foreground mb-4">
                ¿Por qué elegirnos?
              </h4>
              <ul className="space-y-3">
                {[
                  'Consulta inicial gratuita de 60 minutos',
                  'Propuesta técnica detallada en 48h',
                  'Equipo senior dedicado a tu proyecto',
                  'Comunicación transparente y continua',
                  'Garantía de satisfacción 100%'
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-accent/5 border border-accent/20 rounded-3xl p-8 text-center"
            >
              <h4 className="font-display text-xl font-bold text-foreground mb-2">
                ¿Tienes prisa?
              </h4>
              <p className="text-muted-foreground mb-4">
                Agenda una videollamada directa con nuestro equipo técnico.
              </p>
              <button
                
                
               className="px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
                Agendar Videollamada
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact

