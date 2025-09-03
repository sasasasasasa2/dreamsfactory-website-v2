import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Zap, Users, Trophy, Clock, Rocket } from 'lucide-react'

const WhyChooseUs = () => {
  const differentiators = [
    {
      icon: Trophy,
      title: 'Experiencia de Élite',
      description: 'Más de 50 proyectos exitosos para marcas reconocidas internacionalmente. Cada proyecto es una referencia en su industria.',
      stats: '50+ Proyectos de Élite'
    },
    {
      icon: Zap,
      title: 'Tecnología Propietaria',
      description: 'Desarrollamos herramientas y frameworks internos que nos permiten entregar soluciones más rápidas y eficientes.',
      stats: '10+ Herramientas Propias'
    },
    {
      icon: Shield,
      title: 'Desarrollo Ultra Optimizado',
      description: 'Código limpio, arquitecturas escalables y rendimiento excepcional. Cada línea de código está pensada para la excelencia.',
      stats: '99.9% Uptime Garantizado'
    },
    {
      icon: Clock,
      title: 'Soporte Técnico Real',
      description: 'Equipo técnico disponible 24/7 con tiempos de respuesta garantizados. No subcontratamos el soporte.',
      stats: '<2h Tiempo de Respuesta'
    },
    {
      icon: Users,
      title: 'Equipo Multidisciplinar',
      description: 'Desarrolladores senior, diseñadores UX/UI, arquitectos de software y especialistas en DevOps trabajando en sinergia.',
      stats: '15+ Especialistas Senior'
    },
    {
      icon: Rocket,
      title: 'Metodología Ágil Premium',
      description: 'Procesos optimizados que combinan agilidad con calidad. Entregas incrementales con feedback continuo.',
      stats: '2 Semanas por Sprint'
    }
  ]

  const testimonials = [
    {
      quote: "DREAMSFACTORY transformó completamente nuestra presencia digital. El nivel de detalle y la calidad técnica superaron todas nuestras expectativas.",
      author: "Carlos Mendoza",
      position: "CTO, Al Nassr FC",
      company: "Al Nassr FC"
    },
    {
      quote: "No es solo una agencia, es un socio estratégico. Su capacidad para entender nuestro negocio y traducirlo en soluciones técnicas es excepcional.",
      author: "María González",
      position: "CEO, FinTech Solutions",
      company: "FinTech Solutions"
    },
    {
      quote: "La diferencia está en los detalles. Cada pixel, cada interacción, cada línea de código refleja un nivel de profesionalismo que pocas agencias alcanzan.",
      author: "Ahmed Al-Rashid",
      position: "Director Digital, Luxury Brands",
      company: "Luxury Brands MENA"
    }
  ]

  return (
    <section id="nosotros" className="py-20 lg:py-32 bg-muted/30">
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
            Por Qué Somos{' '}
            <span className="gold-gradient">Diferentes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            No somos una agencia más. Somos arquitectos digitales que construyen 
            el futuro tecnológico de marcas visionarias.
          </p>
        </motion.div>

        {/* Differentiators Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {differentiators.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-card border border-border rounded-3xl p-8 hover-lift h-full">
                  {/* Icon */}
                  <div className="flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-xl font-bold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Stats */}
                  <div className="pt-4 border-t border-border">
                    <span className="text-accent font-semibold text-sm">
                      {item.stats}
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Lo Que Dicen Nuestros{' '}
              <span className="gold-gradient">Clientes</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              La confianza de marcas líderes respalda nuestro compromiso con la excelencia.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-3xl p-8 hover-lift"
              >
                {/* Quote */}
                <div className="mb-6">
                  <div className="text-4xl text-accent mb-4">"</div>
                  <p className="text-foreground leading-relaxed italic">
                    {testimonial.quote}
                  </p>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-accent font-bold text-lg">
                      {testimonial.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.position}
                    </div>
                    <div className="text-xs text-accent font-medium">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Company Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-3xl p-8 lg:p-12"
        >
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Números que{' '}
              <span className="gold-gradient">Hablan</span>
            </h3>
            <p className="text-muted-foreground">
              Resultados medibles que demuestran nuestro compromiso con la excelencia.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '50+', label: 'Proyectos Completados', sublabel: 'En 3 continentes' },
              { number: '99.9%', label: 'Uptime Promedio', sublabel: 'Infraestructura robusta' },
              { number: '24/7', label: 'Soporte Técnico', sublabel: 'Respuesta garantizada' },
              { number: '15+', label: 'Especialistas Senior', sublabel: 'Equipo multidisciplinar' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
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
      </div>
    </section>
  )
}

export default WhyChooseUs

