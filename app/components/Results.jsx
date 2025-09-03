import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { TrendingUp, Clock, Users, Award } from 'lucide-react'

const Results = () => {
  const results = [
    {
      icon: TrendingUp,
      metric: '+300%',
      description: 'Aumento en conversiones',
      project: 'Al Nassr FC'
    },
    {
      icon: Clock,
      metric: '2.1s',
      description: 'Tiempo de carga promedio',
      project: 'Optimización Web'
    },
    {
      icon: Users,
      metric: '1M+',
      description: 'Usuarios activos mensuales',
      project: 'Plataformas desarrolladas'
    },
    {
      icon: Award,
      metric: '15+',
      description: 'Premios internacionales',
      project: 'Proyectos reconocidos'
    }
  ]

  return (
    <section className="py-20 lg:py-32 bg-background">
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
            Resultados que{' '}
            <span className="gold-gradient">Hablan por Sí Solos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            No prometemos, entregamos. Cada proyecto es una oportunidad de superar expectativas 
            y generar impacto real en el negocio de nuestros clientes.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Project Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative group">
              <Image src="/alnassr_mockup.png" width={400} height={300}
                alt="Al Nassr FC Project"
                className="w-full h-auto rounded-2xl shadow-2xl group-hover:shadow-3xl transition-shadow duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Project Badge */}
              <div className="absolute top-4 left-4 bg-accent/90 backdrop-blur-sm rounded-full px-4 py-2">
                <span className="text-accent-foreground font-semibold text-sm">Caso de Éxito</span>
              </div>
            </div>

            {/* Project Info */}
            <div className="mt-6">
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                Al Nassr FC - Plataforma Digital Premium
              </h3>
              <p className="text-muted-foreground mb-4">
                Desarrollo completo de la plataforma digital oficial del club, incluyendo 
                sistema de personalización de camisetas con IA y integración de e-commerce avanzado.
              </p>
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'IA Personalización', 'E-commerce'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Results Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {results.map((result, index) => {
              const Icon = result.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-card border border-border rounded-2xl p-6 hover-lift"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-xl mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">
                    {result.metric}
                  </div>
                  <div className="text-sm text-muted-foreground mb-1">
                    {result.description}
                  </div>
                  <div className="text-xs text-accent font-medium">
                    {result.project}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-6 py-3">
            <Award className="w-5 h-5 text-accent" />
            <span className="text-accent font-medium">
              Próximo proyecto: ¿El tuyo?
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Results

