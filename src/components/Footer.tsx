import { motion } from 'framer-motion'
import { ArrowRight, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react'

const footerSections = [
  {
    title: 'About Emaar',
    links: [
      { name: 'Who We Are', href: '#' },
      { name: 'Contact Us', href: '#' },
      { name: 'FAQ', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Whistleblower Line', href: '#' },
      { name: 'Investor Relations', href: '#' },
      { name: 'Press Releases', href: '#' },
      { name: 'Emaar Blogs', href: '#' },
    ]
  },
  {
    title: 'Communities',
    links: [
      { name: 'Expo Living', href: '#' },
      { name: 'The Oasis', href: '#' },
      { name: 'Dubai Hills Estate', href: '#' },
      { name: 'Dubai Creek Harbour', href: '#' },
      { name: 'The Valley', href: '#' },
      { name: 'Emaar Beachfront', href: '#' },
      { name: 'Dubai Marina', href: '#' },
      { name: 'Downtown Dubai', href: '#' },
    ]
  },
  {
    title: 'Latest Launches',
    links: [
      { name: 'Baystar by Vida', href: '#' },
      { name: 'Rosehill at Dubai Hills Estate', href: '#' },
      { name: 'Selvara', href: '#' },
      { name: 'Silva – Dubai Creek Harbour', href: '#' },
      { name: 'Vida Residences Hillside', href: '#' },
      { name: 'Park Gate 2', href: '#' },
      { name: 'Altan', href: '#' },
      { name: 'View All Properties', href: '#' },
    ]
  },
  {
    title: 'Emaar International',
    links: [
      { name: 'KSA', href: '#' },
      { name: 'India', href: '#' },
      { name: 'Pakistan', href: '#' },
      { name: 'Egypt', href: '#' },
      { name: 'Morocco', href: '#' },
      { name: 'Turkey', href: '#' },
    ]
  }
]

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-dark-900 to-dark-800 border-t border-white/10">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">E</span>
                </div>
                <span className="text-2xl font-bold gradient-text">Emaar</span>
              </div>
              <p className="text-white/70 mb-6 leading-relaxed">
                Emaar Properties PJSC is a leading global property developer, creating premium real estate experiences that enrich lives and communities.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-white/70">
                  <Mail size={16} className="text-primary-400" />
                  <span>info@emaar.com</span>
                </div>
                <div className="flex items-center space-x-3 text-white/70">
                  <Phone size={16} className="text-primary-400" />
                  <span>+971 4 366 8888</span>
                </div>
                <div className="flex items-center space-x-3 text-white/70">
                  <MapPin size={16} className="text-primary-400" />
                  <span>Dubai, UAE</span>
                </div>
              </div>
            </motion.div>

            {/* Footer Sections */}
            {footerSections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <h3 className="text-white font-semibold text-lg mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <motion.a
                        href={link.href}
                        className="text-white/60 hover:text-primary-400 transition-colors duration-300 flex items-center group"
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <span>{link.name}</span>
                        <ArrowRight size={12} className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-8 border-t border-white/10"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-semibold text-xl mb-2">Stay Updated</h3>
              <p className="text-white/60">Subscribe to our newsletter for the latest updates and exclusive offers</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="search-input min-w-[300px]"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-8 border-t border-white/10"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Copyright */}
            <div className="text-white/60 text-sm">
              © 2024 Emaar Properties PJSC. All rights reserved.
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white/60 hover:text-primary-400 hover:border-primary-400/50 transition-all duration-300"
                  >
                    <Icon size={18} />
                  </motion.a>
                )
              })}
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-white/60 hover:text-primary-400 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-primary-400 transition-colors duration-300">
                Terms & Conditions
              </a>
              <a href="#" className="text-white/60 hover:text-primary-400 transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
} 