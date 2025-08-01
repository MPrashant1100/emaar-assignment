import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Play, ArrowRight } from 'lucide-react'
import Image from 'next/image'

const heroSlides = [
  {
    id: 1,
    title: 'Expo Living',
    subtitle: 'A community designed for tomorrow',
    description: '1 & 2 bedroom apartments',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    gradient: 'from-blue-600/10 to-purple-600/10'
  },
  {
    id: 2,
    title: 'The Heights Country Club & Wellness',
    subtitle: 'Where Life is Well-Lived',
    description: '3 & 4 Bedroom Townhouses and 4 Bedroom Villas',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2075&q=80',
    gradient: 'from-purple-600/10 to-pink-600/10'
  },
  {
    id: 3,
    title: 'Address Residences Zabeel',
    subtitle: 'Signature residences with panoramic views',
    description: 'Residential Towers',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2053&q=80',
    gradient: 'from-pink-600/10 to-orange-600/10'
  },
  {
    id: 4,
    title: 'Dubai Hills Estate',
    subtitle: 'The green heart of Dubai',
    description: '3 to 6 BEDROOM VILLAS',
    image: '/images/luxury-property.jpg',
    gradient: 'from-green-600/10 to-blue-600/10'
  }
]

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
    setIsAutoPlaying(false)
  }

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 hero-gradient" />
      
      {/* Slides */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-8 animate-fade-in-up">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight animate-slide-up">
                  {heroSlides[currentSlide].title}
                </h1>
                
                <p className="text-2xl md:text-3xl text-white/90 font-light animate-slide-up-delay-1">
                  {heroSlides[currentSlide].subtitle}
                </p>
                
                <p className="text-lg text-white/70 animate-slide-up-delay-2">
                  {heroSlides[currentSlide].description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 animate-slide-up-delay-3">
                <button className="btn-primary group">
                  Explore Properties
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                
                <button className="btn-secondary group">
                  <Play size={18} className="mr-2 group-hover:scale-110 transition-transform duration-300" />
                  Watch Video
                </button>
              </div>
            </div>

            {/* Property Card Preview */}
            <div className="hidden lg:block animate-fade-in-right">
              <div className="property-card p-6 max-w-md mx-auto hover:scale-105 transition-transform duration-500">
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600/80 to-purple-600/80 rounded-2xl flex items-center justify-center animate-pulse">
                    <span className="text-white font-bold text-2xl">🏠</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Premium Properties</h3>
                  <p className="text-white/70">Discover luxury living in Dubai's most prestigious locations</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary-400 font-semibold">Starting from</span>
                    <span className="text-2xl font-bold text-white">AED 1.2M</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center space-x-4">
          <button
            onClick={prevSlide}
            className="p-3 rounded-full glass-effect text-white hover:text-primary-400 hover:scale-110 transition-all duration-300"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Slide indicators */}
          <div className="flex space-x-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index)
                  setIsAutoPlaying(false)
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                  index === currentSlide
                    ? 'bg-primary-400 scale-125'
                    : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-3 rounded-full glass-effect text-white hover:text-primary-400 hover:scale-110 transition-all duration-300"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 z-20 animate-fade-in-delay">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center animate-bounce">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
} 