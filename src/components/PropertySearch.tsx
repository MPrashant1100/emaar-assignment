import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, MapPin, Home, Building, Hotel, Map, DollarSign, Bed } from 'lucide-react'

const propertyTypes = [
  { id: 'apartment', name: 'Apartment', icon: Building },
  { id: 'villa', name: 'Villa', icon: Home },
  { id: 'hotel', name: 'Hotel', icon: Hotel },
  { id: 'townhouse', name: 'Townhouse', icon: Home },
  { id: 'plot', name: 'Plot', icon: Map },
]

const communities = [
  'Expo Living',
  'The Oasis',
  'Dubai Marina',
  'Dubai Hills Estate',
  'Dubai Creek Harbour',
  'Arabian Ranches III',
  'The Valley',
  'Downtown Dubai',
  'Emaar South',
  'Emaar Beachfront',
]

const bedrooms = ['1 Bedroom', '2 Bedrooms', '3 Bedrooms', '4 Bedrooms', '5+ Bedrooms']

export default function PropertySearch() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [selectedType, setSelectedType] = useState('')
  const [selectedCommunity, setSelectedCommunity] = useState('')
  const [selectedBedrooms, setSelectedBedrooms] = useState('')
  const [priceRange, setPriceRange] = useState({ min: '', max: '' })

  return (
    <section className="py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-800/50 to-dark-900/50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Find Your <span className="gradient-text">Dream Property</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Discover premium properties in Dubai's most prestigious locations with our advanced search
          </p>
        </motion.div>

        {/* Search Container */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="glass-effect rounded-3xl p-8"
        >
          {/* Main Search Bar */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
              <input
                type="text"
                placeholder="Search by location, community, or property name..."
                className="search-input pl-12"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary px-8"
            >
              <Search size={20} className="mr-2" />
              Search
            </motion.button>
          </div>

          {/* Expandable Filters */}
          <div className="border-t border-white/10 pt-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors duration-300"
            >
              <Filter size={20} />
              <span>Advanced Filters</span>
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                ▼
              </motion.div>
            </motion.button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 space-y-6"
                >
                  {/* Property Type */}
                  <div>
                    <h4 className="text-white font-semibold mb-3 flex items-center">
                      <Building size={18} className="mr-2" />
                      Property Type
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                      {propertyTypes.map((type) => {
                        const Icon = type.icon
                        return (
                          <motion.button
                            key={type.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedType(selectedType === type.id ? '' : type.id)}
                            className={`filter-chip flex items-center justify-center space-x-2 ${
                              selectedType === type.id ? 'active' : ''
                            }`}
                          >
                            <Icon size={16} />
                            <span>{type.name}</span>
                          </motion.button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Communities */}
                  <div>
                    <h4 className="text-white font-semibold mb-3 flex items-center">
                      <MapPin size={18} className="mr-2" />
                      Communities
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                      {communities.map((community) => (
                        <motion.button
                          key={community}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedCommunity(selectedCommunity === community ? '' : community)}
                          className={`filter-chip ${
                            selectedCommunity === community ? 'active' : ''
                          }`}
                        >
                          {community}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Bedrooms */}
                  <div>
                    <h4 className="text-white font-semibold mb-3 flex items-center">
                      <Bed size={18} className="mr-2" />
                      Bedrooms
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                      {bedrooms.map((bedroom) => (
                        <motion.button
                          key={bedroom}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedBedrooms(selectedBedrooms === bedroom ? '' : bedroom)}
                          className={`filter-chip ${
                            selectedBedrooms === bedroom ? 'active' : ''
                          }`}
                        >
                          {bedroom}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <h4 className="text-white font-semibold mb-3 flex items-center">
                      <DollarSign size={18} className="mr-2" />
                      Price Range (AED)
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/60 text-sm mb-2">Min Price</label>
                        <input
                          type="number"
                          placeholder="0"
                          value={priceRange.min}
                          onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                          className="search-input"
                        />
                      </div>
                      <div>
                        <label className="block text-white/60 text-sm mb-2">Max Price</label>
                        <input
                          type="number"
                          placeholder="100,000,000"
                          value={priceRange.max}
                          onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                          className="search-input"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-primary flex-1"
                    >
                      Apply Filters
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setSelectedType('')
                        setSelectedCommunity('')
                        setSelectedBedrooms('')
                        setPriceRange({ min: '', max: '' })
                      }}
                      className="btn-secondary flex-1"
                    >
                      Clear All
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
        >
          {[
            { label: 'Properties Available', value: '2,500+', icon: Home },
            { label: 'Communities', value: '15+', icon: Map },
            { label: 'Happy Customers', value: '50K+', icon: Building },
            { label: 'Years Experience', value: '25+', icon: DollarSign },
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 glass-effect rounded-2xl"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-white/60">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
} 