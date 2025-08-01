import { useState, useEffect } from 'react'
import { Menu, X, Globe, Phone, MessageCircle, Search } from 'lucide-react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'About Us', href: '#about' },
    { name: 'Latest Launches', href: '#launches' },
    { name: 'Communities', href: '#communities' },
    { name: 'Sustainability', href: '#sustainability' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 animate-slide-down ${
        isScrolled 
          ? 'glass-effect shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600/90 to-purple-600/90 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <span className="text-xl font-bold gradient-text">Emaar</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="nav-link hover:-translate-y-0.5 transition-transform duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language selector */}
            <button className="flex items-center space-x-1 px-3 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 hover:text-white hover:scale-105 transition-all duration-300">
              <Globe size={16} />
              <span>ENG</span>
            </button>

            {/* Contact buttons */}
            <button className="p-2 rounded-full bg-primary-500/20 border border-primary-400/30 text-primary-400 hover:bg-primary-500/30 hover:scale-105 transition-all duration-300">
              <Phone size={16} />
            </button>

            <button className="p-2 rounded-full bg-secondary-500/20 border border-secondary-400/30 text-secondary-400 hover:bg-secondary-500/30 hover:scale-105 transition-all duration-300">
              <MessageCircle size={16} />
            </button>

            {/* Search button */}
            <button className="p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 hover:text-white hover:scale-105 transition-all duration-300">
              <Search size={16} />
            </button>

            {/* Get in Touch button */}
            <button className="btn-primary">
              Get in Touch
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg glass-effect text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`md:hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="glass-effect mx-4 mb-4 rounded-2xl p-6">
          <nav className="space-y-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block text-white/80 hover:text-white transition-colors duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </nav>
          
          <div className="mt-6 pt-6 border-t border-white/20">
            <div className="flex items-center justify-center space-x-4">
              <button className="p-2 rounded-full bg-primary-500/20 border border-primary-400/30 text-primary-400">
                <Phone size={16} />
              </button>
              <button className="p-2 rounded-full bg-secondary-500/20 border border-secondary-400/30 text-secondary-400">
                <MessageCircle size={16} />
              </button>
              <button className="btn-primary">
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
} 