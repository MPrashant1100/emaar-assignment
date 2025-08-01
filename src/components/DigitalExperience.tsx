import { motion } from 'framer-motion'
import { Smartphone, Download, ArrowRight, CheckCircle, Wifi, CreditCard, Calendar, Shield } from 'lucide-react'
import Image from 'next/image'

const appFeatures = [
  {
    icon: Wifi,
    title: 'Construction updates',
    description: 'Real-time updates on your property construction progress'
  },
  {
    icon: CreditCard,
    title: 'Online payments',
    description: 'Secure and convenient payment processing'
  },
  {
    icon: Calendar,
    title: 'Amenities booking',
    description: 'Book community facilities and services instantly'
  },
  {
    icon: Shield,
    title: 'Property management',
    description: 'Complete control over your property portfolio'
  }
]

export default function DigitalExperience() {
  return (
    <section className="py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-dark-800/50 to-secondary-900/20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-full px-6 py-2"
              >
                <Smartphone size={20} className="text-primary-400" />
                <span className="text-primary-400 font-semibold">DIGITAL EXPERIENCE</span>
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold text-white leading-tight"
              >
                THE ONE APP YOU NEED FOR ALL YOUR <span className="gradient-text">PROPERTY NEEDS</span>
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
                className="text-xl text-white/70"
              >
                Emaar One allows homeowners and tenants to fully manage their property from their phone anytime anywhere.
              </motion.p>
            </div>

            {/* Features Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {appFeatures.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-primary-400/30 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-2">{feature.title}</h4>
                      <p className="text-white/60 text-sm">{feature.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Download Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center space-x-3 bg-black text-white px-8 py-4 rounded-2xl hover:bg-gray-900 transition-all duration-300"
                >
                  <Download size={24} />
                  <div className="text-left">
                    <div className="text-xs text-white/60">Download on the</div>
                    <div className="text-sm font-semibold">App Store</div>
                  </div>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center space-x-3 bg-black text-white px-8 py-4 rounded-2xl hover:bg-gray-900 transition-all duration-300"
                >
                  <Download size={24} />
                  <div className="text-left">
                    <div className="text-xs text-white/60">Get it on</div>
                    <div className="text-sm font-semibold">Google Play</div>
                  </div>
                </motion.button>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 text-primary-400 hover:text-primary-300 transition-colors duration-300"
              >
                <span className="font-semibold">Learn more about Emaar One</span>
                <ArrowRight size={16} />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* App Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Floating Phone Mockup */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative mx-auto w-80 h-96"
            >
              {/* Phone Frame */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-[3rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-[2.5rem] overflow-hidden relative">
                  {/* App Screen */}
                  <div className="absolute inset-0 bg-gradient-to-br from-dark-800 to-dark-900 p-6">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold text-sm">E</span>
                      </div>
                      <div className="text-white font-semibold">Emaar One</div>
                      <div className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center">
                        <div className="w-4 h-4 bg-white/60 rounded-full"></div>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="space-y-4">
                      <div className="bg-white/10 rounded-2xl p-4">
                        <div className="text-white font-semibold mb-2">Property Overview</div>
                        <div className="text-white/60 text-sm">Dubai Hills Estate</div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white/10 rounded-2xl p-3">
                          <div className="text-primary-400 text-xs mb-1">Status</div>
                          <div className="text-white text-sm font-semibold">Under Construction</div>
                        </div>
                        <div className="bg-white/10 rounded-2xl p-3">
                          <div className="text-primary-400 text-xs mb-1">Progress</div>
                          <div className="text-white text-sm font-semibold">75%</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-2xl p-4">
                        <div className="text-white font-semibold mb-2">Quick Actions</div>
                        <div className="flex space-x-3">
                          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                            <CheckCircle size={20} className="text-white" />
                          </div>
                          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                            <Calendar size={20} className="text-white" />
                          </div>
                          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                            <CreditCard size={20} className="text-white" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-full blur-xl"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-10 -left-10 w-16 h-16 bg-gradient-to-br from-secondary-500/20 to-accent-500/20 rounded-full blur-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
} 