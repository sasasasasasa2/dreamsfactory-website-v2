'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUp, Linkedin, Github, Twitter, Mail } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const footerLinks = {
    servicios: [
      { name: 'Desarrollo Web Premium', href: '#servicios' },
      { name: 'Software Personalizado', href: '#servicios' },
      { name: 'Integraciones Avanzadas', href: '#servicios' },
      { name: 'Infraestructura Técnica', href: '#servicios' }
    ],
    empresa: [
      { name: 'Sobre Nosotros', href: '#nosotros' },
      { name: 'Portfolio', href: '#portfolio' },
      { name: 'Proceso de Trabajo', href: '#servicios' },
      { name: 'Contacto', href: '#contacto' }
    ],
    recursos: [
      { name: 'Blog Técnico', href: '/blog' },
      { name: 'Casos de Estudio', href: '/casos-estudio' },
      { name: 'Documentación', href: '/docs' },
      { name: 'Centro de Ayuda', href: '/ayuda' }
    ]
  }

  const socialLinks = [
    { icon: Linkedin, href: 'https://linkedin.com/company/dreamsfactory', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/dreamsfactory', label: 'GitHub' },
    { icon: Twitter, href: 'https://twitter.com/dreamsfactory', label: 'Twitter' },
    { icon: Mail, href: 'mailto:hello@dreamsfactory.com', label: 'Email' }
  ]

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <Image src="/dreamsfactory_logo.png" width={32} height={32} 
                alt="DREAMSFACTORY" 
                className="h-10 w-auto mb-6"
              />
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Somos arquitectos digitales que construyen el futuro tecnológico 
                de marcas visionarias. Cada proyecto es una oportunidad de crear 
                algo extraordinario.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-muted hover:bg-accent hover:text-accent-foreground rounded-xl flex items-center justify-center transition-colors duration-200"
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  )
                })}
              </div>
            </motion.div>

            {/* Services Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="font-display text-lg font-semibold text-foreground mb-6">
                Servicios
              </h4>
              <ul className="space-y-3">
                {footerLinks.servicios.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Company Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="font-display text-lg font-semibold text-foreground mb-6">
                Empresa
              </h4>
              <ul className="space-y-3">
                {footerLinks.empresa.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Resources Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="font-display text-lg font-semibold text-foreground mb-6">
                Recursos
              </h4>
              <ul className="space-y-3">
                {footerLinks.recursos.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-12 border-t border-border"
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="font-display text-xl font-bold text-foreground mb-2">
                Mantente al día con las últimas tendencias
              </h4>
              <p className="text-muted-foreground">
                Recibe insights técnicos, casos de estudio y tendencias de desarrollo 
                directamente en tu inbox.
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button className="px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
                Suscribirse
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <div className="py-8 border-t border-border">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <div className="flex flex-col lg:flex-row items-center gap-4 text-sm text-muted-foreground">
              <span>© 2024 DREAMSFACTORY. Todos los derechos reservados.</span>
              <div className="flex gap-6">
                <a href="/privacidad" className="hover:text-foreground transition-colors">
                  Política de Privacidad
                </a>
                <a href="/terminos" className="hover:text-foreground transition-colors">
                  Términos de Servicio
                </a>
                <a href="/cookies" className="hover:text-foreground transition-colors">
                  Cookies
                </a>
              </div>
            </div>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              
              size="sm"
              
             className="px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
              Volver arriba
              <ArrowUp className="ml-2 h-4 w-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

