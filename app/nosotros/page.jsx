'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Users, Target, Award, Globe, Lightbulb, Shield } from 'lucide-react'

const AboutPage = () => {
  const navigate = null

  const team = [
    {
      name: 'Carlos Rodríguez',
      position: 'CEO & Founder',
      expertise: 'Estrategia Digital, Liderazgo Técnico',
      experience: '15+ años',
      description: 'Visionario tecnológico con experiencia en transformación digital para Fortune 500.',
      avatar: '/api/placeholder/150/150'
    },
    {
      name: 'María González',
      position: 'CTO',
      expertise: 'Arquitectura de Software, DevOps',
      experience: '12+ años',
      description: 'Experta en arquitecturas escalables y sistemas de alta disponibilidad.',
      avatar: '/api/placeholder/150/150'
    },
    {
      name: 'Ahmed Al-Rashid',
      position: 'Head of Design',
      expertise: 'UX/UI Design, Design Systems',
      experience: '10+ años',
      description: 'Diseñador galardonado especializado en experiencias digitales premium.',
      avatar: '/api/placeholder/150/150'
    },
    {
      name: 'Elena Petrov',
      position: 'Lead Developer',
      expertise: 'Full-Stack Development, AI/ML',
      experience: '8+ años',
      description: 'Desarrolladora senior especializada en soluciones con inteligencia artificial.',
      avatar: '/api/placeholder/150/150'
    },
    {
      name: 'James Wilson',
      position: 'Head of Growth',
      expertise: 'Marketing Digital, Analytics',
      experience: '9+ años',
      description: 'Estratega de crecimiento con track record en escalado de startups.',
      avatar: '/api/placeholder/150/150'
    },
    {
      name: 'Sofia Andersson',
      position: 'Project Manager',
      expertise: 'Agile, Scrum, Delivery',
      experience: '7+ años',
      description: 'Gestora de proyectos certificada en metodologías ágiles y entrega continua.',
      avatar: '/api/placeholder/150/150'
    }
  ]

  const values = [
    {
      icon: Target,
      title: 'Excelencia Sin Compromisos',
      description: 'Cada línea de código, cada pixel, cada interacción está pensada para la perfección. No entregamos proyectos, creamos obras maestras digitales.'
    },
    {
      icon: Lightbulb,
      title: 'Innovación Constante',
      description: 'Estamos siempre a la vanguardia tecnológica. Adoptamos las últimas tecnologías y metodologías para mantener a nuestros clientes por delante de la competencia.'
    },
    {
      icon: Shield,
      title: 'Transparencia Total',
      description: 'Comunicación clara, procesos transparentes y reportes detallados. Nuestros clientes siempre saben exactamente en qué punto está su proyecto.'
    },
    {
      icon: Users,
      title: 'Colaboración Estratégica',
      description: 'No somos solo proveedores, somos socios estratégicos. Trabajamos codo a codo con nuestros clientes para entender y superar sus objetivos de negocio.'
    }
  ]

  const milestones = [
    {
      year: '2019',
      title: 'Fundación de DREAMSFACTORY',
      description: 'Iniciamos con la visión de crear soluciones digitales que marquen la diferencia.'
    },
    {
      year: '2020',
      title: 'Primer Cliente Enterprise',
      description: 'Desarrollamos nuestra primera plataforma para una multinacional europea.'
    },
    {
      year: '2021',
      title: 'Expansión Internacional',
      description: 'Abrimos operaciones en MENA y comenzamos proyectos en 3 continentes.'
    },
    {
      year: '2022',
      title: 'Reconocimiento Global',
      description: 'Ganamos nuestro primer premio internacional por excelencia en desarrollo web.'
    },
    {
      year: '2023',
      title: 'Al Nassr FC Partnership',
      description: 'Desarrollamos la plataforma digital oficial del club, nuestro proyecto más ambicioso.'
    },
    {
      year: '2024',
      title: 'Líder en Innovación',
      description: 'Reconocidos como una de las agencias más innovadoras de Europa y MENA.'
    }
  ]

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
              Sobre Nosotros
            </h1>
          </div>
        </div>
      </header>

      <main className="py-12 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h1 className="font-display text-4xl lg:text-6xl font-bold text-foreground mb-6">
              Arquitectos del{' '}
              <span className="gold-gradient">Futuro Digital</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Somos más que una agencia de desarrollo. Somos visionarios tecnológicos 
              que transforman ideas ambiciosas en realidades digitales que marcan la diferencia. 
              Cada proyecto es una oportunidad de crear algo extraordinario.
            </p>
          </motion.div>

          {/* Mission & Vision */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-card border border-border rounded-3xl p-8 lg:p-12"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-accent" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Nuestra Misión
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Transformar la manera en que las organizaciones interactúan con la tecnología, 
                creando soluciones digitales que no solo resuelven problemas, sino que generan 
                ventajas competitivas sostenibles y experiencias memorables para los usuarios finales.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-card border border-border rounded-3xl p-8 lg:p-12"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                  <Globe className="w-6 h-6 text-accent" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Nuestra Visión
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Ser reconocidos globalmente como los arquitectos digitales de referencia para 
                organizaciones visionarias, estableciendo nuevos estándares de excelencia en 
                desarrollo de software y siendo el catalizador de la próxima generación de innovaciones digitales.
              </p>
            </motion.div>
          </div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Nuestros{' '}
                <span className="gold-gradient">Valores</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Los principios que guían cada decisión, cada línea de código y cada interacción con nuestros clientes.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    className="bg-card border border-border rounded-3xl p-8 hover-lift"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-foreground mb-3">
                          {value.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Nuestro{' '}
                <span className="gold-gradient">Recorrido</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Desde nuestros humildes comienzos hasta convertirnos en líderes de la innovación digital.
              </p>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-border"></div>

              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
                    className={`flex items-center ${
                      index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                      <div className="bg-card border border-border rounded-2xl p-6">
                        <div className="text-accent font-bold text-lg mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="font-display text-xl font-bold text-foreground mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {milestone.description}
                        </p>
                      </div>
                    </div>

                    {/* Timeline Dot */}
                    <div className="relative z-10 w-4 h-4 bg-accent rounded-full border-4 border-background"></div>

                    <div className="w-1/2"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Team */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Nuestro{' '}
                <span className="gold-gradient">Equipo</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Profesionales excepcionales unidos por la pasión de crear soluciones digitales extraordinarias.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                  className="bg-card border border-border rounded-3xl p-8 text-center hover-lift"
                >
                  <div className="w-24 h-24 bg-accent/10 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-2xl font-bold text-accent">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    {member.name}
                  </h3>
                  <div className="text-accent font-semibold mb-2">
                    {member.position}
                  </div>
                  <div className="text-sm text-muted-foreground mb-3">
                    {member.expertise} • {member.experience}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="bg-card border border-border rounded-3xl p-8 lg:p-12 mb-20"
          >
            <div className="text-center mb-8">
              <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
                Números que{' '}
                <span className="gold-gradient">Nos Definen</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { number: '50+', label: 'Proyectos Completados', sublabel: 'En 3 continentes' },
                { number: '15+', label: 'Especialistas Senior', sublabel: 'Equipo multidisciplinar' },
                { number: '99.9%', label: 'Uptime Promedio', sublabel: 'Infraestructura robusta' },
                { number: '24/7', label: 'Soporte Técnico', sublabel: 'Respuesta garantizada' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 1.1 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl lg:text-4xl font-bold text-accent mb-2">
                    {stat.number}
                  </div>
                  <div className="font-semibold text-foreground mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.sublabel}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-center"
          >
            <div className="bg-card border border-border rounded-3xl p-12">
              <h3 className="font-display text-3xl font-bold text-foreground mb-4">
                ¿Listo para Conocernos Mejor?
              </h3>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Agenda una videollamada con nuestro equipo y descubre cómo podemos 
                ayudarte a materializar tu visión digital más ambiciosa.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => window.location.href = "/"}
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4"
                >
                  Agendar Reunión
                </button>
                <button
                  onClick={() => window.location.href = "/"}
                  variant="outline"
                  size="lg"
                  className="border-accent/20 text-accent hover:bg-accent hover:text-accent-foreground px-8 py-4"
                >
                  Ver Nuestro Trabajo
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}

export default AboutPage

