import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Home, Star } from 'lucide-react'
import Image from 'next/image'

const communities = [
  {
    id: 1,
    name: 'Expo Living',
    subtitle: 'A community designed for tomorrow',
    description: '1 & 2 bedroom apartments',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    price: 'Starting from AED 850K',
    rating: 4.8,
    reviews: 124,
    gradient: 'from-blue-500/20 to-purple-500/20'
  },
  {
    id: 2,
    name: 'The Heights Country Club & Wellness',
    subtitle: 'Where Life is Well-Lived',
    description: '3 & 4 Bedroom Townhouses and 4 Bedroom Villas',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2075&q=80',
    price: 'Starting from AED 2.5M',
    rating: 4.9,
    reviews: 89,
    gradient: 'from-purple-500/20 to-pink-500/20'
  },
  {
    id: 3,
    name: 'Dubai Hills Estate',
    subtitle: 'The green heart of Dubai',
    description: '3 to 6 BEDROOM VILLAS',
    image: '/images/luxury-property.jpg',
    price: 'Starting from AED 3.2M',
    rating: 4.7,
    reviews: 156,
    gradient: 'from-green-500/20 to-blue-500/20'
  },
  {
    id: 4,
    name: 'Dubai Creek Harbour',
    subtitle: 'Views to Live for',
    description: 'Apartments and Villas',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2053&q=80',
    price: 'Starting from AED 1.8M',
    rating: 4.6,
    reviews: 98,
    gradient: 'from-pink-500/20 to-orange-500/20'
  },
  {
    id: 5,
    name: 'Arabian Ranches III',
    subtitle: 'Find your happy',
    description: '3 & 4 Bedroom Villas',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    price: 'Starting from AED 2.1M',
    rating: 4.8,
    reviews: 112,
    gradient: 'from-orange-500/20 to-red-500/20'
  },
  {
    id: 6,
    name: 'Downtown Dubai',
    subtitle: 'THE ULTIMATE ADDRESS',
    description: '1 to 6 Bedroom Apartments',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    price: 'Starting from AED 1.5M',
    rating: 4.9,
    reviews: 203,
    gradient: 'from-red-500/20 to-purple-500/20'
  }
]

export default function FeaturedCommunities() {
  return (
    <section id="communities" className="py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-900/50 to-dark-800/50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="gradient-text">Communities</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Discover our most prestigious communities, each designed to offer a unique lifestyle experience in Dubai's most sought-after locations
          </p>
        </motion.div>

        {/* Communities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {communities.map((community, index) => (
            <motion.div
              key={community.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="community-card group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden rounded-t-3xl">
                <Image
                  src={community.image}
                  alt={community.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${community.gradient}`} />
                
                {/* Overlay Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  {/* Top */}
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                      <Home size={24} className="text-white" />
                    </div>
                    <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                      <Star size={16} className="text-yellow-400 fill-current" />
                      <span className="text-white text-sm font-semibold">{community.rating}</span>
                    </div>
                  </div>
                  
                  {/* Bottom */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-1 text-white/80 text-sm">
                      <MapPin size={14} />
                      <span>{community.reviews} reviews</span>
                    </div>
                    <div className="text-white font-semibold">{community.price}</div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors duration-300">
                    {community.name}
                  </h3>
                  <p className="text-lg text-white/90 font-light mb-2">
                    {community.subtitle}
                  </p>
                  <p className="text-white/70">
                    {community.description}
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 text-primary-400 hover:text-primary-300 transition-colors duration-300"
                >
                  <span className="font-semibold">Explore Community</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg px-8 py-4"
          >
            View All Communities
            <ArrowRight size={20} className="ml-2" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
} 