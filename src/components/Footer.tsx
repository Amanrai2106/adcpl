import { motion } from 'framer-motion'
import { Youtube, Music2, Instagram, Linkedin, Twitter } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    'Our Services': [
      'Architecture Design',
      'Landscape Architecture',
      'Master Planning & Urban Design',
      'Project Management',
      'Zoological Park Design',
      'Tourism Development',
      'Interior Design'
    ],
    'Project Categories': [
      'Landscape',
      'Zoological Parks',
      'Urban Design',
      'Tourism Development',
      'Religious Architecture'
    ],
    'Company': [
      'Our Story',
      'Portfolio',
      'Expertise',
      'Team',
      'Careers'
    ],
    'Contact': [
      'studio@arunkumardesigners.com',
      'Partner with us'
    ]
  }

  return (
    <footer className="bg-midnight text-white pt-32 pb-12 overflow-hidden relative">
      {/* Subtle decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-24 mb-32">
          {/* Brand Logo Section */}
          <div className="lg:w-1/3 flex-shrink-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-7xl md:text-8xl lg:text-[120px] xl:text-[140px] font-black leading-none tracking-tighter text-white">
                ADCPL
              </h2>
              <p className="text-lg text-white/40 max-w-xs font-medium leading-relaxed">
                Designing in harmony with nature and human experience since 1991.
              </p>
            </motion.div>
          </div>

          {/* Links Grid Section */}
          <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-y-12 gap-x-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-6">
                <h4 className="text-[13px] font-bold text-accent uppercase tracking-[0.2em]">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-[15px] font-medium text-white/50 hover:text-white transition-all duration-300 inline-block">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-10">
          {/* Copyright & Legal */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-10 text-[13px] text-white/30">
            <span className="font-bold text-white/50">©{currentYear} ADCPL</span>
            <div className="flex gap-8 font-medium">
              <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms of Use</a>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-8">
            {[Youtube, Music2, Instagram, Linkedin, Twitter].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 text-white/40 hover:bg-accent hover:text-white transition-all duration-300 hover:-translate-y-1 border border-white/5"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
