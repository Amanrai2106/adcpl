import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Globe, ChevronDown, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
  ]

  const navbarTextColor = isScrolled || !isHomePage ? 'text-midnight' : 'text-white'
  const navbarBgColor = isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${navbarBgColor}`}
    >
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className={`text-2xl font-bold tracking-tighter ${navbarTextColor}`}>
            ADCPL
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-12">
          <ul className={`flex items-center gap-8 font-medium ${navbarTextColor}`}>
            {navLinks.map((link) => (
              <li key={link.name} className="relative group">
                {link.href.startsWith('/#') ? (
                  <a href={link.href} className="hover:opacity-80 transition-opacity">
                    {link.name}
                  </a>
                ) : (
                  <Link to={link.href} className="hover:opacity-80 transition-opacity">
                    {link.name}
                  </Link>
                )}
                <span className={`absolute -bottom-1 left-0 w-0 h-[1px] ${isScrolled || !isHomePage ? 'bg-midnight' : 'bg-white'} transition-all duration-300 group-hover:w-full`} />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-6">
            <button className={`flex items-center gap-1 font-medium ${navbarTextColor}`}>
              <Globe size={18} />
              <span>EN</span>
              <ChevronDown size={14} />
            </button>
            <Link
              to="/contact"
              className={`px-8 py-3 font-semibold text-white bg-primary btn-clipped hover:bg-opacity-90 transition-all`}
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X size={28} className="text-midnight" />
          ) : (
            <Menu size={28} className={navbarTextColor} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[110] lg:hidden flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="text-2xl font-bold tracking-tighter text-midnight">ADCPL</div>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 text-midnight">
                <X size={32} />
              </button>
            </div>

            <ul className="flex flex-col gap-6 mb-12">
              {navLinks.map((link) => (
                <li key={link.name}>
                  {link.href.startsWith('/#') ? (
                    <a
                      href={link.href}
                      className="text-3xl font-semibold text-midnight hover:text-accent transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-3xl font-semibold text-midnight hover:text-accent transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col gap-6">
              <button className="flex items-center gap-2 text-xl font-medium text-midnight">
                <Globe size={24} />
                <span>Select Language (EN)</span>
              </button>
              <Link
                to="/contact"
                className="w-full py-4 text-center font-bold text-white bg-primary rounded-lg text-xl"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
