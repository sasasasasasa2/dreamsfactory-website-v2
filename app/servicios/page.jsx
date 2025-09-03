'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Check, ArrowRight, Star, Clock, Shield, Zap } from 'lucide-react'

const ServicesPage = () => {
  const navigate = null
  const [selectedService, setSelectedService] = useState('web-development')

  const services = {
    'web-development': {
      icon: "/services_icons.png",
      title: 'Desarrollo Web Premium',
      subtitle: 'Sitios web y aplicaciones de alto rendimiento',
      description: 'Creamos experiencias web excepcionales que combinan diseño elegante con tecnología de vanguardia. Cada proyecto está optimizado para conversión, rendimiento y escalabilidad.',
      startingPrice: '€5,000',
      deliveryTime: '4-8 semanas',
      features: [
        'Diseño responsive premium',
        'Optimización SEO avanzada',
        'Performance sub-2 segundos',
        'Integración CMS personalizada',
        'Analytics y tracking avanzado',
        'Soporte técnico 24/7',
        'Hosting y mantenimiento',
        'Certificados SSL incluidos'
      ],
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Strapi'],
      packages: [
        {
          name: 'Esencial',
          price: '€5,000',
          description: 'Perfecto para startups y pequeñas empresas',
          features: [
            'Hasta 5 páginas',
            'Diseño responsive',
            'SEO básico',
            'Formulario de contacto',
            'Analytics básico',
            '3 meses soporte'
          ]
        },
        {
          name: 'Profesional',
          price: '€12,000',
          description: 'Ideal para empresas en crecimiento',
          features: [
            'Hasta 15 páginas',
            'CMS personalizado',
            'SEO avanzado',
            'Integraciones API',
            'Analytics avanzado',
            '6 meses soporte',
            'Optimización conversión'
          ],
          popular: true
        },
        {
          name: 'Enterprise',
          price: '€25,000+',
          description: 'Para grandes organizaciones',
          features: [
            'Páginas ilimitadas',
            'Arquitectura escalable',
            'Integraciones complejas',
            'Multi-idioma',
            'CDN global',
            '12 meses soporte',
            'Consultoría estratégica'
          ]
        }
      ]
    },
    'software-development': {
      icon: "/services_icons.png",
      title: 'Software Personalizado',
      subtitle: 'Aplicaciones que transforman procesos de negocio',
      description: 'Desarrollamos software a medida que automatiza procesos, mejora la eficiencia y genera ventajas competitivas reales para tu organización.',
      startingPrice: '€15,000',
      deliveryTime: '8-16 semanas',
      features: [
        'Apps nativas iOS/Android',
        'Aplicaciones de escritorio',
        'Sistemas de gestión ERP',
        'Integraciones empresariales',
        'APIs robustas y escalables',
        'Arquitectura cloud-native',
        'Seguridad enterprise',
        'Documentación completa'
      ],
      technologies: ['React Native', 'Flutter', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
      packages: [
        {
          name: 'MVP',
          price: '€15,000',
          description: 'Valida tu idea con un producto mínimo viable',
          features: [
            'Funcionalidades core',
            'Una plataforma (iOS/Android)',
            'Backend básico',
            'Base de datos',
            'Testing básico',
            '3 meses soporte'
          ]
        },
        {
          name: 'Completo',
          price: '€35,000',
          description: 'Aplicación completa lista para mercado',
          features: [
            'Funcionalidades avanzadas',
            'Multi-plataforma',
            'Backend robusto',
            'Integraciones API',
            'Testing completo',
            '6 meses soporte',
            'Analytics integrado'
          ],
          popular: true
        },
        {
          name: 'Enterprise',
          price: '€75,000+',
          description: 'Solución empresarial completa',
          features: [
            'Sistema completo',
            'Múltiples módulos',
            'Integraciones complejas',
            'Seguridad avanzada',
            'Escalabilidad enterprise',
            '12 meses soporte',
            'Formación incluida'
          ]
        }
      ]
    },
    'integrations': {
      icon: "/services_icons.png",
      title: 'Integraciones Avanzadas',
      subtitle: 'Conectamos sistemas complejos con elegancia',
      description: 'Creamos puentes digitales entre tus sistemas existentes, automatizamos flujos de trabajo y optimizamos el intercambio de datos para máxima eficiencia.',
      startingPrice: '€8,000',
      deliveryTime: '6-12 semanas',
      features: [
        'APIs RESTful y GraphQL',
        'Automatizaciones con IA',
        'Integraciones ERP/CRM',
        'Microservicios escalables',
        'Webhooks y eventos',
        'Sincronización en tiempo real',
        'Monitoreo y alertas',
        'Documentación técnica'
      ],
      technologies: ['Node.js', 'Python', 'AWS Lambda', 'Docker', 'Kubernetes', 'Redis'],
      packages: [
        {
          name: 'Básico',
          price: '€8,000',
          description: 'Integraciones simples entre 2-3 sistemas',
          features: [
            'Hasta 3 integraciones',
            'APIs REST básicas',
            'Sincronización programada',
            'Documentación básica',
            'Testing funcional',
            '3 meses soporte'
          ]
        },
        {
          name: 'Avanzado',
          price: '€18,000',
          description: 'Ecosistema de integraciones complejo',
          features: [
            'Hasta 8 integraciones',
            'APIs GraphQL',
            'Tiempo real',
            'Automatizaciones IA',
            'Monitoreo avanzado',
            '6 meses soporte',
            'Dashboard de control'
          ],
          popular: true
        },
        {
          name: 'Enterprise',
          price: '€40,000+',
          description: 'Arquitectura de integraciones enterprise',
          features: [
            'Integraciones ilimitadas',
            'Microservicios',
            'Event-driven architecture',
            'IA y ML integrado',
            'SLA garantizado',
            '12 meses soporte',
            'Consultoría continua'
          ]
        }
      ]
    },
    'infrastructure': {
      icon: "/services_icons.png",
      title: 'Infraestructura Técnica',
      subtitle: 'Arquitecturas cloud escalables y seguras',
      description: 'Diseñamos y gestionamos infraestructuras cloud robustas que garantizan máximo rendimiento, seguridad y disponibilidad para tus aplicaciones críticas.',
      startingPrice: '€3,000/mes',
      deliveryTime: '2-4 semanas setup',
      features: [
        'Arquitectura cloud AWS/Azure',
        'CI/CD automatizado',
        'Monitoreo 24/7',
        'Backup automático',
        'Escalado automático',
        'Seguridad multicapa',
        'Optimización costos',
        'Soporte técnico dedicado'
      ],
      technologies: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'Prometheus'],
      packages: [
        {
          name: 'Startup',
          price: '€3,000/mes',
          description: 'Infraestructura básica para startups',
          features: [
            'Hasta 3 aplicaciones',
            'Monitoreo básico',
            'Backup diario',
            'SSL incluido',
            'Soporte business hours',
            'SLA 99.5%'
          ]
        },
        {
          name: 'Business',
          price: '€8,000/mes',
          description: 'Infraestructura robusta para empresas',
          features: [
            'Hasta 10 aplicaciones',
            'Monitoreo avanzado',
            'Backup continuo',
            'CDN global',
            'Soporte 24/7',
            'SLA 99.9%',
            'Escalado automático'
          ],
          popular: true
        },
        {
          name: 'Enterprise',
          price: '€20,000+/mes',
          description: 'Infraestructura enterprise de misión crítica',
          features: [
            'Aplicaciones ilimitadas',
            'Multi-región',
            'Disaster recovery',
            'Compliance completo',
            'Soporte dedicado',
            'SLA 99.99%',
            'Consultoría continua'
          ]
        }
      ]
    }
  }

  const currentService = services[selectedService]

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
              Servicios Premium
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
              Servicios de{' '}
              <span className="gold-gradient">Élite Digital</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Soluciones tecnológicas premium diseñadas para superar expectativas 
              y generar ventajas competitivas reales en tu industria.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Service Navigation */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  Nuestros Servicios
                </h3>
                <nav className="space-y-2">
                  {Object.entries(services).map(([key, service]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedService(key)}
                      className={`w-full text-left p-3 rounded-xl transition-all duration-200 ${
                        selectedService === key
                          ? 'bg-accent text-accent-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Image src="/services_icons.png" width={32} height={32} alt="" className="w-5 h-5" />
                        <span className="font-medium">{service.title}</span>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>
            </motion.div>

            {/* Service Content */}
            <motion.div
              key={selectedService}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-3"
            >
              {/* Service Header */}
              <div className="bg-card border border-border rounded-3xl p-8 lg:p-12 mb-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className="flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl">
                    <Image src="/services_icons.png" width={32} height={32} alt="" className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                      {currentService.title}
                    </h2>
                    <p className="text-xl text-muted-foreground mb-4">
                      {currentService.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2 text-accent">
                        <Star className="w-4 h-4" />
                        Desde {currentService.startingPrice}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {currentService.deliveryTime}
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {currentService.description}
                </p>
              </div>

              {/* Features */}
              <div className="bg-card border border-border rounded-3xl p-8 lg:p-12 mb-8">
                <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                  ¿Qué Incluye?
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {currentService.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-6 h-6 bg-accent/10 rounded-full">
                        <Check className="w-4 h-4 text-accent" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="bg-card border border-border rounded-3xl p-8 lg:p-12 mb-8">
                <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                  Tecnologías que Utilizamos
                </h3>
                <div className="flex flex-wrap gap-3">
                  {currentService.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-muted rounded-full text-sm font-medium text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Packages */}
              <div className="bg-card border border-border rounded-3xl p-8 lg:p-12">
                <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                  Paquetes Disponibles
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {currentService.packages.map((pkg, index) => (
                    <div
                      key={index}
                      className={`relative p-6 rounded-2xl border transition-all duration-300 hover:shadow-lg ${
                        pkg.popular
                          ? 'border-accent bg-accent/5 ring-2 ring-accent/20'
                          : 'border-border bg-background hover:border-accent/50'
                      }`}
                    >
                      {pkg.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                            Más Popular
                          </span>
                        </div>
                      )}
                      
                      <div className="text-center mb-6">
                        <h4 className="font-display text-xl font-bold text-foreground mb-2">
                          {pkg.name}
                        </h4>
                        <div className="text-3xl font-bold text-accent mb-2">
                          {pkg.price}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {pkg.description}
                        </p>
                      </div>

                      <ul className="space-y-3 mb-6">
                        {pkg.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-accent flex-shrink-0" />
                            <span className="text-sm text-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        className={`w-full ${
                          pkg.popular
                            ? 'bg-accent hover:bg-accent/90 text-accent-foreground'
                            : 'variant-outline border-accent/20 text-accent hover:bg-accent hover:text-accent-foreground'
                        }`}
                        onClick={() => window.location.href = "/"}
                      >
                        Solicitar Cotización
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Process Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-20"
          >
            <div className="text-center mb-12">
              <h3 className="font-display text-3xl font-bold text-foreground mb-4">
                Nuestro Proceso de{' '}
                <span className="gold-gradient">Excelencia</span>
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Metodología probada que garantiza resultados excepcionales en cada proyecto.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: '01',
                  title: 'Análisis Estratégico',
                  description: 'Entendemos profundamente tu negocio, objetivos y desafíos específicos.',
                  icon: Shield
                },
                {
                  step: '02',
                  title: 'Diseño & Arquitectura',
                  description: 'Creamos la solución perfecta con diseño centrado en el usuario.',
                  icon: Zap
                },
                {
                  step: '03',
                  title: 'Desarrollo Premium',
                  description: 'Construimos con las mejores prácticas y tecnologías de vanguardia.',
                  icon: Star
                },
                {
                  step: '04',
                  title: 'Lanzamiento & Soporte',
                  description: 'Garantizamos el éxito continuo con soporte técnico dedicado.',
                  icon: Check
                }
              ].map((phase, index) => {
                const Icon = phase.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="relative mb-6">
                      <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-accent" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-accent-foreground">
                          {phase.step}
                        </span>
                      </div>
                    </div>
                    <h4 className="font-display text-lg font-semibold text-foreground mb-3">
                      {phase.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {phase.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mt-20"
          >
            <div className="bg-card border border-border rounded-3xl p-12">
              <h3 className="font-display text-3xl font-bold text-foreground mb-4">
                ¿Listo para Transformar tu Negocio?
              </h3>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Agenda una consulta estratégica gratuita de 60 minutos y descubre 
                cómo podemos llevar tu proyecto al siguiente nivel.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => window.location.href = "/"}
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4"
                >
                  Agendar Consulta Gratuita
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button
                  onClick={() => window.location.href = "/"}
                  variant="outline"
                  size="lg"
                  className="border-accent/20 text-accent hover:bg-accent hover:text-accent-foreground px-8 py-4"
                >
                  Ver Casos de Éxito
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}

export default ServicesPage

