// SEO utilities for dynamic meta tags
export const updatePageMeta = (title, description, keywords = '', canonical = '') => {
  // Update title
  document.title = title

  // Update meta description
  const metaDescription = document.querySelector('meta[name="description"]')
  if (metaDescription) {
    metaDescription.setAttribute('content', description)
  }

  // Update meta keywords
  const metaKeywords = document.querySelector('meta[name="keywords"]')
  if (metaKeywords && keywords) {
    metaKeywords.setAttribute('content', keywords)
  }

  // Update canonical URL
  const canonicalLink = document.querySelector('link[rel="canonical"]')
  if (canonicalLink && canonical) {
    canonicalLink.setAttribute('href', canonical)
  }

  // Update Open Graph tags
  const ogTitle = document.querySelector('meta[property="og:title"]')
  if (ogTitle) {
    ogTitle.setAttribute('content', title)
  }

  const ogDescription = document.querySelector('meta[property="og:description"]')
  if (ogDescription) {
    ogDescription.setAttribute('content', description)
  }

  const ogUrl = document.querySelector('meta[property="og:url"]')
  if (ogUrl && canonical) {
    ogUrl.setAttribute('content', canonical)
  }

  // Update Twitter tags
  const twitterTitle = document.querySelector('meta[property="twitter:title"]')
  if (twitterTitle) {
    twitterTitle.setAttribute('content', title)
  }

  const twitterDescription = document.querySelector('meta[property="twitter:description"]')
  if (twitterDescription) {
    twitterDescription.setAttribute('content', description)
  }

  const twitterUrl = document.querySelector('meta[property="twitter:url"]')
  if (twitterUrl && canonical) {
    twitterUrl.setAttribute('content', canonical)
  }
}

// Page-specific SEO configurations
export const seoConfig = {
  home: {
    title: 'DREAMSFACTORY - Agencia de Desarrollo Web y Software de Alto Nivel',
    description: 'Desarrollamos soluciones web y software premium para marcas que exigen excelencia. Especialistas en React, Next.js, IA y arquitecturas escalables. Más de 50 proyectos exitosos.',
    keywords: 'desarrollo web, software personalizado, React, Next.js, agencia desarrollo, Madrid, España, IA, integraciones, DevOps',
    canonical: 'https://dreamsfactory.com/'
  },
  portfolio: {
    title: 'Portfolio - Casos de Éxito | DREAMSFACTORY',
    description: 'Descubre nuestros casos de éxito más destacados. Proyectos premium para Al Nassr FC, FinTech, Healthcare y más. Resultados que hablan por sí solos.',
    keywords: 'portfolio, casos de éxito, proyectos web, Al Nassr FC, desarrollo premium, resultados',
    canonical: 'https://dreamsfactory.com/portfolio'
  },
  services: {
    title: 'Servicios Premium de Desarrollo | DREAMSFACTORY',
    description: 'Servicios de desarrollo web, software personalizado, integraciones avanzadas e infraestructura cloud. Soluciones premium desde €5,000.',
    keywords: 'servicios desarrollo, desarrollo web premium, software personalizado, integraciones, DevOps, precios',
    canonical: 'https://dreamsfactory.com/servicios'
  },
  about: {
    title: 'Sobre Nosotros - Arquitectos del Futuro Digital | DREAMSFACTORY',
    description: 'Conoce al equipo de especialistas senior detrás de DREAMSFACTORY. Más de 50 proyectos exitosos, 15+ especialistas y presencia en 3 continentes.',
    keywords: 'sobre nosotros, equipo, especialistas senior, empresa desarrollo, Madrid, experiencia',
    canonical: 'https://dreamsfactory.com/nosotros'
  },
  blog: {
    title: 'Blog Técnico - Insights y Tendencias | DREAMSFACTORY',
    description: 'Artículos técnicos sobre desarrollo web, IA, DevOps y tendencias tecnológicas. Conocimiento compartido por nuestros especialistas senior.',
    keywords: 'blog técnico, artículos desarrollo, tendencias tecnológicas, React, Next.js, IA, DevOps',
    canonical: 'https://dreamsfactory.com/blog'
  }
}

// Generate structured data for different page types
export const generateStructuredData = (type, data) => {
  const baseData = {
    "@context": "https://schema.org"
  }

  switch (type) {
    case 'service':
      return {
        ...baseData,
        "@type": "Service",
        "name": data.name,
        "description": data.description,
        "provider": {
          "@type": "Organization",
          "name": "DREAMSFACTORY",
          "url": "https://dreamsfactory.com"
        },
        "offers": {
          "@type": "Offer",
          "price": data.price,
          "priceCurrency": "EUR",
          "availability": "https://schema.org/InStock"
        }
      }

    case 'article':
      return {
        ...baseData,
        "@type": "Article",
        "headline": data.title,
        "description": data.description,
        "author": {
          "@type": "Person",
          "name": data.author
        },
        "publisher": {
          "@type": "Organization",
          "name": "DREAMSFACTORY",
          "logo": {
            "@type": "ImageObject",
            "url": "https://dreamsfactory.com/logo.png"
          }
        },
        "datePublished": data.datePublished,
        "dateModified": data.dateModified || data.datePublished
      }

    case 'portfolio':
      return {
        ...baseData,
        "@type": "CreativeWork",
        "name": data.title,
        "description": data.description,
        "creator": {
          "@type": "Organization",
          "name": "DREAMSFACTORY"
        },
        "dateCreated": data.dateCreated,
        "genre": data.category
      }

    default:
      return baseData
  }
}

// Performance optimization utilities
export const preloadCriticalResources = () => {
  // Preload critical fonts
  const fontLink = document.createElement('link')
  fontLink.rel = 'preload'
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap'
  fontLink.as = 'style'
  fontLink.crossOrigin = 'anonymous'
  document.head.appendChild(fontLink)

  // Preload critical images
  const heroImage = new Image()
  heroImage.src = '/assets/dreamsfactory_hero.png'
  
  const logo = new Image()
  logo.src = '/assets/dreamsfactory_logo.png'
}

// Analytics and tracking
export const trackPageView = (pageName) => {
  // Google Analytics 4 tracking (when implemented)
  if (typeof gtag !== 'undefined') {
    gtag('config', 'GA_MEASUREMENT_ID', {
      page_title: document.title,
      page_location: window.location.href
    })
  }

  // Custom analytics tracking
  console.log(`Page view tracked: ${pageName}`)
}

