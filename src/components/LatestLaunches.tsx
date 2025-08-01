import { motion } from 'framer-motion'
import { ArrowRight, Star, MapPin, Calendar, Users } from 'lucide-react'
import Image from 'next/image'

const latestLaunches = [
  {
    id: 1,
    name: 'Baystar by Vida',
    location: 'Rashid Yachts & Marina',
    description: 'Essence of Branded Marina Living',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2053&q=80',
    price: 'Starting from AED 1.2M',
    rating: 4.9,
    completion: 'Q4 2024',
    units: '450',
    status: 'NEWLY LAUNCHED',
    gradient: 'from-blue-500/20 to-cyan-500/20'
  },
  {
    id: 2,
    name: 'Rosehill at Dubai Hills Estate',
    location: 'Dubai Hills Estate',
    description: 'The Quintessence of Emerald Horizons',
    image: '/images/luxury-property.jpg',
    price: 'Starting from AED 2.8M',
    rating: 4.8,
    completion: 'Q2 2025',
    units: '320',
    status: 'NEWLY LAUNCHED',
    gradient: 'from-green-500/20 to-emerald-500/20'
  },
  {
    id: 3,
    name: 'Selvara at Grand Polo Club & Resort',
    location: 'Grand Polo Club & Resort',
    description: 'Embrace Rarity & Refinement',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2075&q=80',
    price: 'Starting from AED 4.5M',
    rating: 4.9,
    completion: 'Q3 2025',
    units: '180',
    status: 'NEWLY LAUNCHED',
    gradient: 'from-purple-500/20 to-pink-500/20'
  },
  {
    id: 4,
    name: 'Silva – Dubai Creek Harbour',
    location: 'Dubai Creek Harbour',
    description: 'Poised Living, Framed by Nature',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    price: 'Starting from AED 1.8M',
    rating: 4.7,
    completion: 'Q1 2025',
    units: '280',
    status: 'NEWLY LAUNCHED',
    gradient: 'from-pink-500/20 to-rose-500/20'
  }
]

export default function LatestLaunches() {
  return (
    <section id="launches" className="py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-800/50 to-dark-900/50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-full px-6 py-2 mb-6">
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
            <span className="text-primary-400 font-semibold text-sm">LATEST LAUNCHES</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            New <span className="gradient-text">Developments</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Be among the first to discover our latest property launches, featuring cutting-edge design and premium amenities
          </p>
        </motion.div>

        {/* Launches Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {latestLaunches.map((launch, index) => (
            <motion.div
              key={launch.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="property-card group cursor-pointer overflow-hidden"
            >
              {/* Image Container */}
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={launch.image}
                  alt={launch.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${launch.gradient}`} />
                
                {/* Status Badge */}
                <div className="absolute top-4 left-4">
                  <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    {launch.status}
                  </div>
                </div>

                {/* Rating */}
                <div className="absolute top-4 right-4">
                  <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                    <Star size={16} className="text-yellow-400 fill-current" />
                    <span className="text-white text-sm font-semibold">{launch.rating}</span>
                  </div>
                </div>

                {/* Bottom Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center justify-between text-white/80 text-sm">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>Completion: {launch.completion}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users size={14} />
                      <span>{launch.units} units</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors duration-300">
                    {launch.name}
                  </h3>
                  <div className="flex items-center space-x-2 text-white/60 mb-3">
                    <MapPin size={16} />
                    <span>{launch.location}</span>
                  </div>
                  <p className="text-white/80 mb-4">
                    {launch.description}
                  </p>
                  <div className="text-2xl font-bold text-primary-400">
                    {launch.price}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 text-primary-400 hover:text-primary-300 transition-colors duration-300"
                >
                  <span className="font-semibold">Learn More</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass-effect rounded-3xl p-8 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              Stay Updated with Latest Launches
            </h3>
            <p className="text-white/70 mb-6 max-w-2xl mx-auto">
              Get exclusive early access to our newest developments and special pre-launch offers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Subscribe to Updates
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                View All Properties
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 