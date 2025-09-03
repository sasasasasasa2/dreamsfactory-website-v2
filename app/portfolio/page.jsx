'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, Github, Calendar, Users, Award, TrendingUp } from 'lucide-react'

const PortfolioPage = () => {
  const navigate = null
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'Al Nassr FC - Plataforma Digital Premium',
      category: 'E-commerce & Sports',
      year: '2024',
      client: 'Al Nassr Football Club',
      duration: '6 meses',
      team: '8 especialistas',
      image: "/alnassr_mockup.png",
      description: 'Desarrollo completo de la plataforma digital oficial del club de fútbol Al Nassr FC, incluyendo un innovador sistema de personalización de camisetas mediante inteligencia artificial y una integración avanzada de e-commerce.',
      challenge: 'Crear una experiencia digital premium que refleje el prestigio del club y permita a los fanáticos personalizar productos oficiales con tecnología de vanguardia.',
      solution: 'Implementamos una plataforma React con Node.js backend, integración de IA para personalización de productos, sistema de pagos internacional y dashboard administrativo completo.',
      results: [
        { metric: '+300%', description: 'Aumento en conversiones online' },
        { metric: '500K+', description: 'Usuarios registrados en 6 meses' },
        { metric: '2.1s', description: 'Tiempo de carga promedio' },
        { metric: '€2.5M', description: 'Ingresos generados primer año' }
      ],
      technologies: ['React', 'Node.js', 'TensorFlow', 'Stripe', 'AWS', 'MongoDB'],
      features: [
        'Sistema de personalización con IA',
        'E-commerce multiidioma',
        'Integración con redes sociales',
        'Dashboard de analytics',
        'Sistema de membresías',
        'App móvil complementaria'
      ],
      testimonial: {
        quote: "DREAMSFACTORY no solo entregó una plataforma excepcional, sino que transformó completamente nuestra estrategia digital. Los resultados superaron todas nuestras expectativas.",
        author: "Carlos Mendoza",
        position: "CTO, Al Nassr FC"
      }
    },
    {
      id: 2,
      title: 'FinTech Analytics Dashboard',
      category: 'Financial Technology',
      year: '2024',
      client: 'FinTech Solutions EMEA',
      duration: '4 meses',
      team: '6 especialistas',
      image: '/api/placeholder/800/600',
      description: 'Dashboard analítico avanzado para gestión de inversiones con visualizaciones en tiempo real, algoritmos de predicción y herramientas de análisis de riesgo.',
      challenge: 'Procesar y visualizar millones de puntos de datos financieros en tiempo real con latencia mínima y máxima precisión.',
      solution: 'Arquitectura de microservicios con React frontend, APIs GraphQL, WebSockets para datos en tiempo real y algoritmos de machine learning para predicciones.',
      results: [
        { metric: '1M+', description: 'Puntos de datos procesados/día' },
        { metric: '<100ms', description: 'Latencia promedio de respuesta' },
        { metric: '99.9%', description: 'Uptime garantizado' },
        { metric: '+150%', description: 'Eficiencia en análisis' }
      ],
      technologies: ['Next.js', 'D3.js', 'WebSocket', 'PostgreSQL', 'Redis', 'Python'],
      features: [
        'Visualizaciones interactivas',
        'Alertas inteligentes',
        'Análisis predictivo',
        'Reportes automatizados',
        'API para terceros',
        'Cumplimiento regulatorio'
      ]
    },
    {
      id: 3,
      title: 'Healthcare Management Platform',
      category: 'Healthcare Technology',
      year: '2023',
      client: 'MedTech International',
      duration: '8 meses',
      team: '12 especialistas',
      image: '/api/placeholder/800/600',
      description: 'Sistema integral de gestión hospitalaria con capacidades de telemedicina, IA diagnóstica y gestión completa de pacientes.',
      challenge: 'Digitalizar procesos hospitalarios complejos manteniendo los más altos estándares de seguridad y cumplimiento médico.',
      solution: 'Plataforma modular con Vue.js frontend, Python backend, integración FHIR, IA para diagnóstico asistido y sistema de telemedicina.',
      results: [
        { metric: '50K+', description: 'Pacientes gestionados' },
        { metric: '94%', description: 'Precisión diagnóstica IA' },
        { metric: '+200%', description: 'Eficiencia operativa' },
        { metric: '100%', description: 'Cumplimiento HIPAA' }
      ],
      technologies: ['Vue.js', 'Python', 'TensorFlow', 'FHIR', 'PostgreSQL', 'Docker'],
      features: [
        'Gestión de pacientes',
        'Telemedicina integrada',
        'IA diagnóstica',
        'Historiales médicos',
        'Facturación automática',
        'Cumplimiento regulatorio'
      ]
    },
    {
      id: 4,
      title: 'Luxury E-commerce Experience',
      category: 'Luxury Retail',
      year: '2023',
      client: 'Luxury Brands MENA',
      duration: '5 meses',
      team: '7 especialistas',
      image: '/api/placeholder/800/600',
      description: 'Tienda online premium con experiencias de compra inmersivas, realidad aumentada para prueba de productos y personalización avanzada.',
      challenge: 'Crear una experiencia de compra digital que iguale el lujo y exclusividad de las boutiques físicas.',
      solution: 'Shopify Plus personalizado con Three.js para 3D, AR.js para realidad aumentada, y sistema de personalización premium.',
      results: [
        { metric: '+250%', description: 'Aumento en revenue online' },
        { metric: '85%', description: 'Tasa de conversión carrito' },
        { metric: '70%', description: 'Retención de clientes' },
        { metric: '€5M', description: 'Ventas primer año' }
      ],
      technologies: ['Shopify Plus', 'Three.js', 'AR.js', 'Klaviyo', 'Algolia', 'Stripe'],
      features: [
        'Experiencias AR/VR',
        'Personalización premium',
        'Concierge digital',
        'Programa de fidelidad',
        'Integración CRM',
        'Analytics avanzados'
      ]
    }
  ]

  const categories = ['Todos', 'E-commerce', 'FinTech', 'Healthcare', 'Luxury']
  const [activeCategory, setActiveCategory] = useState('Todos')

  const filteredProjects = activeCategory === 'Todos' 
    ? projects 
    : projects.filter(project => project.category.includes(activeCategory))

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => window.location.href = "/"}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al inicio
            </button>
            <div className="h-6 w-px bg-border"></div>
            <h1 className="font-display text-xl font-bold text-foreground">
              Portfolio Completo
            </h1>
          </div>
        </div>
      </header>

      <main className="py-12 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="font-display text-4xl lg:text-6xl font-bold text-foreground mb-6">
              Casos de{' '}
              <span className="gold-gradient">Éxito</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Cada proyecto es una historia de transformación digital. Descubre cómo 
              hemos ayudado a marcas líderes a alcanzar sus objetivos más ambiciosos.
            </p>
          </motion.div>

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-accent text-accent-foreground shadow-lg'
                    : 'bg-card text-muted-foreground hover:text-foreground border border-border hover:border-accent/50'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="space-y-20">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card border border-border rounded-3xl overflow-hidden hover-lift">
                  <div className="grid lg:grid-cols-2 gap-0">
                    {/* Project Image */}
                    <div className="relative overflow-hidden">
                      <Image src={project.image} width={32} height={32}
                        alt={project.title}
                        className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {/* Project Actions */}
                      <div className="absolute top-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors">
                          <ExternalLink className="w-5 h-5 text-white" />
                        </button>
                        <button className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors">
                          <Github className="w-5 h-5 text-white" />
                        </button>
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-6 left-6 bg-accent/90 backdrop-blur-sm rounded-full px-4 py-2">
                        <span className="text-accent-foreground font-semibold text-sm">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Project Content */}
                    <div className="p-8 lg:p-12">
                      {/* Project Meta */}
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {project.year}
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          {project.team}
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4" />
                          {project.duration}
                        </div>
                      </div>

                      {/* Project Title */}
                      <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
                        {project.title}
                      </h2>

                      {/* Client */}
                      <p className="text-accent font-semibold mb-4">
                        Cliente: {project.client}
                      </p>

                      {/* Description */}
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

                      {/* Results */}
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        {project.results.map((result, resultIndex) => (
                          <div key={resultIndex} className="text-center p-4 bg-muted/50 rounded-xl">
                            <div className="text-2xl font-bold text-accent mb-1">
                              {result.metric}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {result.description}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* CTA */}
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold group"
                      >
                        Ver Caso de Estudio Completo
                        <TrendingUp className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-20"
          >
            <div className="bg-card border border-border rounded-3xl p-12">
              <h3 className="font-display text-3xl font-bold text-foreground mb-4">
                ¿Tu Proyecto Será el Próximo?
              </h3>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Cada gran historia comienza con una conversación. Cuéntanos tu visión 
                y te mostraremos cómo convertirla en el próximo caso de éxito.
              </p>
              <button
                onClick={() => window.location.href = "/"}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4"
              >
                Iniciar Mi Proyecto
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}

export default PortfolioPage

