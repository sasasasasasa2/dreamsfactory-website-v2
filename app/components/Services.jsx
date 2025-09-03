'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Code, Smartphone, Zap, Cloud } from 'lucide-react'
import Image from 'next/image'

const Services = () => {
  const services = [
    {
      icon: '/services_icons.png',
      title: 'Desarrollo Web Premium',
      description: 'Sitios web y aplicaciones de alto rendimiento con tecnologías de vanguardia. Desde landing pages hasta plataformas complejas.',
      features: [
        'React, Next.js, Vue.js',
        'Diseño responsive premium',
        'Optimización SEO avanzada',
        'Performance sub-2 segundos'
      ],
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
      price: 'Desde €5,000'
    },
    {
      icon: '/services_icons.png',
      title: 'Software Personalizado',
      description: 'Desarrollo de aplicaciones móviles y de escritorio que transforman procesos de negocio y generan ventajas competitivas.',
      features: [
        'Apps nativas iOS/Android',
        'Aplicaciones de escritorio',
        'Sistemas de gestión',
        'Integraciones empresariales'
      ],
      technologies: ['React Native', 'Flutter', 'Node.js', 'Python'],
      price: 'Desde €15,000'
    },
    {
      icon: '/services_icons.png',
      title: 'Integraciones Avanzadas',
      description: 'Conectamos sistemas complejos con APIs robustas, automatizaciones inteligentes y flujos de datos optimizados.',
      features: [
        'APIs RESTful y GraphQL',
        'Automatizaciones con IA',
        'Integraciones ERP/CRM',
        'Microservicios escalables'
      ],
      technologies: ['Node.js', 'Python', 'AWS', 'Docker'],
      price: 'Desde €8,000'
    },
    {
      icon: '/services_icons.png',
      title: 'Infraestructura Técnica',
      description: 'Arquitecturas cloud escalables, DevOps profesional y monitoreo 24/7 para garantizar máximo rendimiento.',
      features: [
        'Arquitectura cloud AWS/Azure',
        'CI/CD automatizado',
        'Monitoreo y alertas',
        'Backup y recuperación'
      ],
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
      price: 'Desde €3,000/mes'
    }
  ]

  const scrollToContact = () => {
    const element = document.querySelector('#contacto')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="servicios" className="py-20 lg:py-32 bg-background">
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
            Servicios de{' '}
            <span className="gold-gradient">Élite Digital</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            No ofrecemos servicios genéricos. Cada solución está diseñada para superar 
            expectativas y generar ventajas competitivas reales en tu industria.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-card border border-border rounded-3xl p-8 lg:p-10 hover-lift h-full">
                {/* Service Icon */}
                <div className="flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                  <Image 
                    src="/services_icons.png" 
                    alt={service.title}
                    width={32}
                    height={32}
                    className="w-8 h-8"
                  />
                </div>

                {/* Service Header */}
                <div className="mb-6">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Features List */}
                <div className="mb-6">
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <div>
                    <div className="text-2xl font-bold text-accent">{service.price}</div>
                    <div className="text-sm text-muted-foreground">Inversión inicial</div>
                  </div>
                  <button
                    onClick={scrollToContact}
                    className="group border border-accent/20 text-accent hover:bg-accent hover:text-accent-foreground px-4 py-2 rounded-lg transition-colors"
                  >
                    Consultar
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform inline" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 lg:mt-32"
        >
          <div className="text-center mb-12">
            <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Nuestro Proceso de{' '}
              <span className="gold-gradient">Excelencia</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Metodología probada que garantiza resultados excepcionales en cada proyecto.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Análisis Estratégico', description: 'Entendemos tu negocio y objetivos' },
              { step: '02', title: 'Diseño & Arquitectura', description: 'Creamos la solución perfecta' },
              { step: '03', title: 'Desarrollo Premium', description: 'Construimos con excelencia técnica' },
              { step: '04', title: 'Lanzamiento & Soporte', description: 'Garantizamos el éxito continuo' }
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-accent">{phase.step}</span>
                </div>
                <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                  {phase.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-card border border-border rounded-3xl p-8 lg:p-12">
            <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
              ¿Listo para Transformar tu Negocio?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Agenda una consulta estratégica gratuita y descubre cómo podemos 
              llevar tu proyecto al siguiente nivel.
            </p>
            <button
              onClick={scrollToContact}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4 rounded-lg"
            >
              Agendar Consulta Gratuita
              <ArrowRight className="ml-2 h-5 w-5 inline" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services

