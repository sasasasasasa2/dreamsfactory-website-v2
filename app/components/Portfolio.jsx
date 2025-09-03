'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowRight } from 'lucide-react'

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'Al Nassr FC',
      category: 'e-commerce',
      description: 'Plataforma digital oficial con sistema de personalización de camisetas mediante IA y e-commerce avanzado.',
      image: "/alnassr_mockup.png",
      technologies: ['React', 'Node.js', 'IA', 'Stripe'],
      metrics: {
        conversion: '+300%',
        users: '500K+',
        performance: '2.1s'
      },
      featured: true
    },
    {
      id: 2,
      title: 'FinTech Dashboard',
      category: 'web-app',
      description: 'Dashboard analítico para gestión de inversiones con visualizaciones en tiempo real.',
      image: '/api/placeholder/600/400',
      technologies: ['Next.js', 'D3.js', 'WebSocket', 'PostgreSQL'],
      metrics: {
        dataPoints: '1M+',
        latency: '<100ms',
        uptime: '99.9%'
      }
    },
    {
      id: 3,
      title: 'Healthcare Platform',
      category: 'software',
      description: 'Sistema integral de gestión hospitalaria con telemedicina y IA diagnóstica.',
      image: '/api/placeholder/600/400',
      technologies: ['Vue.js', 'Python', 'TensorFlow', 'FHIR'],
      metrics: {
        patients: '50K+',
        accuracy: '94%',
        efficiency: '+200%'
      }
    },
    {
      id: 4,
      title: 'Luxury E-commerce',
      category: 'e-commerce',
      description: 'Tienda online premium con experiencias de compra inmersivas y AR.',
      image: '/api/placeholder/600/400',
      technologies: ['Shopify Plus', 'Three.js', 'AR.js', 'Klaviyo'],
      metrics: {
        revenue: '+250%',
        cart: '85%',
        retention: '70%'
      }
    }
  ]

  const filters = [
    { id: 'all', name: 'Todos' },
    { id: 'web-app', name: 'Web Apps' },
    { id: 'e-commerce', name: 'E-commerce' },
    { id: 'software', name: 'Software' }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-muted/30">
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
            Portfolio de{' '}
            <span className="gold-gradient">Excelencia</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Cada proyecto es una obra maestra digital. Descubre cómo transformamos 
            visiones ambiciosas en realidades tecnológicas que generan impacto.
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-background text-muted-foreground hover:text-foreground border border-border'
                }`}
              >
                {filter.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`group relative ${project.featured ? 'lg:col-span-2' : ''}`}
            >
              <div className="bg-card border border-border rounded-3xl overflow-hidden hover-lift">
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <Image src={project.image} width={32} height={32}
                    alt={project.title}
                    className="w-full h-64 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Project Actions */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                      <ExternalLink className="w-5 h-5 text-white" />
                    </button>
                    <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                      <Github className="w-5 h-5 text-white" />
                    </button>
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-accent/90 backdrop-blur-sm rounded-full px-4 py-2">
                      <span className="text-accent-foreground font-semibold text-sm">Proyecto Destacado</span>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6 lg:p-8">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-lg font-bold text-accent">{value}</div>
                        <div className="text-xs text-muted-foreground capitalize">{key}</div>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    
                    
                   className="px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
                    Ver Caso de Estudio
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <button
            size="lg"
            
           className="px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
            Ver Portfolio Completo
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio

