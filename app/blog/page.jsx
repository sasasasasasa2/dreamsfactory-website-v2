'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Clock, User, ArrowRight, Search, Tag } from 'lucide-react'

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')

  const categories = ['Todos', 'Desarrollo Web', 'IA & ML', 'DevOps', 'UX/UI', 'Tendencias']

  const blogPosts = [
    {
      id: 1,
      title: 'El Futuro del Desarrollo Web: React Server Components y Next.js 14',
      excerpt: 'Exploramos las últimas innovaciones en React Server Components y cómo Next.js 14 está revolucionando la manera en que construimos aplicaciones web modernas.',
      category: 'Desarrollo Web',
      author: 'Elena Petrov',
      date: '2024-03-15',
      readTime: '8 min',
      image: '/api/placeholder/600/400',
      featured: true,
      tags: ['React', 'Next.js', 'Server Components', 'Performance']
    },
    {
      id: 2,
      title: 'Implementando IA en E-commerce: Personalización que Convierte',
      excerpt: 'Casos prácticos de cómo la inteligencia artificial está transformando la experiencia de compra online y aumentando las conversiones hasta un 300%.',
      category: 'IA & ML',
      author: 'Carlos Rodríguez',
      date: '2024-03-10',
      readTime: '12 min',
      image: '/api/placeholder/600/400',
      tags: ['IA', 'E-commerce', 'Personalización', 'Conversión']
    },
    {
      id: 3,
      title: 'Arquitecturas Serverless: Escalabilidad Sin Límites',
      excerpt: 'Guía completa para diseñar e implementar arquitecturas serverless que escalen automáticamente y reduzcan costos operativos significativamente.',
      category: 'DevOps',
      author: 'María González',
      date: '2024-03-05',
      readTime: '10 min',
      image: '/api/placeholder/600/400',
      tags: ['Serverless', 'AWS Lambda', 'Escalabilidad', 'Cloud']
    },
    {
      id: 4,
      title: 'Design Systems: La Clave para Productos Digitales Consistentes',
      excerpt: 'Cómo crear y mantener design systems que aceleren el desarrollo y garanticen experiencias de usuario coherentes en todos los touchpoints.',
      category: 'UX/UI',
      author: 'Ahmed Al-Rashid',
      date: '2024-02-28',
      readTime: '7 min',
      image: '/api/placeholder/600/400',
      tags: ['Design Systems', 'UX', 'Consistencia', 'Productividad']
    },
    {
      id: 5,
      title: 'WebAssembly: Rendimiento Nativo en el Navegador',
      excerpt: 'Exploramos las posibilidades de WebAssembly para aplicaciones web de alto rendimiento y casos de uso donde marca la diferencia.',
      category: 'Desarrollo Web',
      author: 'Elena Petrov',
      date: '2024-02-20',
      readTime: '9 min',
      image: '/api/placeholder/600/400',
      tags: ['WebAssembly', 'Performance', 'Navegador', 'Optimización']
    },
    {
      id: 6,
      title: 'Tendencias 2024: El Futuro del Desarrollo de Software',
      excerpt: 'Análisis de las tendencias tecnológicas que definirán el desarrollo de software en 2024 y cómo prepararse para adoptarlas.',
      category: 'Tendencias',
      author: 'Carlos Rodríguez',
      date: '2024-02-15',
      readTime: '11 min',
      image: '/api/placeholder/600/400',
      tags: ['Tendencias', '2024', 'Futuro', 'Tecnología']
    }
  ]

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'Todos' || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const featuredPost = blogPosts.find(post => post.featured)
  const regularPosts = filteredPosts.filter(post => !post.featured)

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
              Blog Técnico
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
              Insights{' '}
              <span className="gold-gradient">Técnicos</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Compartimos conocimiento, tendencias y mejores prácticas del mundo del 
              desarrollo de software y la innovación digital.
            </p>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              {/* Search */}
              <div className="relative w-full lg:w-96">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Buscar artículos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full px-3 py-2 border border-border rounded-lg"
                />
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-card text-muted-foreground hover:text-foreground border border-border hover:border-accent/50'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Featured Post */}
          {featuredPost && selectedCategory === 'Todos' && !searchTerm && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-16"
            >
              <div className="bg-card border border-border rounded-3xl overflow-hidden hover-lift">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative">
                    <Image src={featuredPost.image} width={32} height={32}
                      alt={featuredPost.title}
                      className="w-full h-64 lg:h-full object-cover"
                    />
                    <div className="absolute top-6 left-6 bg-accent rounded-full px-4 py-2">
                      <span className="text-accent-foreground font-semibold text-sm">
                        Destacado
                      </span>
                    </div>
                  </div>
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="bg-muted px-3 py-1 rounded-full">
                        {featuredPost.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(featuredPost.date).toLocaleDateString('es-ES', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {featuredPost.readTime}
                      </div>
                    </div>
                    <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
                      {featuredPost.title}
                    </h2>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {featuredPost.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">
                            {featuredPost.author}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Autor
                          </div>
                        </div>
                      </div>
                      <button className="px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
                        Leer Artículo
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="bg-card border border-border rounded-3xl overflow-hidden hover-lift group"
              >
                <div className="relative">
                  <Image src={post.image} width={32} height={32}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-accent/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-accent-foreground font-semibold text-sm">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(post.date).toLocaleDateString('es-ES', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-muted rounded-full text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                    {post.tags.length > 2 && (
                      <span className="px-2 py-1 bg-muted rounded-full text-xs text-muted-foreground">
                        +{post.tags.length - 2}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-accent">
                          {post.author.charAt(0)}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {post.author}
                      </span>
                    </div>
                    <button
                      
                      size="sm"
                      
                     className="px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
                      Leer más
                      <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* No Results */}
          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                No se encontraron artículos
              </h3>
              <p className="text-muted-foreground mb-4">
                Intenta con otros términos de búsqueda o categorías.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('Todos')
                }}
                variant="outline"
              >
                Limpiar filtros
              </button>
            </motion.div>
          )}

          {/* Newsletter Subscription */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-20"
          >
            <div className="bg-card border border-border rounded-3xl p-8 lg:p-12 text-center">
              <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
                No Te Pierdas Nuestros{' '}
                <span className="gold-gradient">Insights</span>
              </h3>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Suscríbete a nuestro newsletter y recibe los últimos artículos técnicos, 
                tendencias y mejores prácticas directamente en tu inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="flex-1"
                />
                <button className="px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
                  Suscribirse
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Sin spam. Solo contenido de valor. Cancela cuando quieras.
              </p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}

export default BlogPage

