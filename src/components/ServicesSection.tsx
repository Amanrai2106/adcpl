import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Trees, Building, PawPrint, Landmark, ArrowRight, LayoutGrid, Briefcase, Palette } from 'lucide-react'
import { Link } from 'react-router-dom'

const services = [
  {
    title: 'Architecture Design',
    icon: Building,
    description: 'Functional and aesthetically refined built environments.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000'
  },
  {
    title: 'Landscape Architecture',
    icon: Trees,
    description: 'Outdoor environments connecting people and nature.',
    color: 'text-green-600',
    bg: 'bg-green-50',
    image: 'https://images.unsplash.com/photo-1558905619-17154744673f?q=80&w=2000'
  },
  {
    title: 'Master Planning',
    icon: LayoutGrid,
    description: 'Strategic solutions for large-scale developments.',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
    image: 'https://images.unsplash.com/photo-1449156001935-d2863fb22690?q=80&w=2000'
  },
  {
    title: 'Zoological Parks',
    icon: PawPrint,
    description: 'Immersive and responsible habitat design.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=2000'
  },
  {
    title: 'Tourism Development',
    icon: Landmark,
    description: 'Experiential destinations with projection mapping.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000'
  },
  {
    title: 'Interior Design',
    icon: Palette,
    description: 'Identity-driven, functional spatial comfort.',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000'
  }
]

const ServicesSection = () => {
  const targetRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
  })

  // Calculate total translation based on number of cards
  // 6 services + 1 CTA card = 7 cards total
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"])

  return (
    <section ref={targetRef} id="services" className="relative h-[400vh] bg-[#F9F8F3]">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Progress Indicator */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-48 h-1 bg-midnight/5 rounded-full overflow-hidden">
          <motion.div 
            style={{ scaleX: scrollYProgress }} 
            className="h-full bg-accent origin-left"
          />
        </div>

        {/* Header */}
        <div className="container mx-auto px-6 mb-16 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-accent font-semibold tracking-[0.2em] uppercase mb-4 block"
          >
            What we offer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-bold text-midnight mb-8"
          >
            Our Services
          </motion.h2>
          <p className="text-xl text-midnight/60 max-w-3xl mx-auto mb-10 leading-relaxed">
            We provide integrated consultancy services covering planning, design, and project execution across multiple disciplines.
          </p>
          <div className="flex items-center justify-center gap-3 text-midnight/40 mt-12">
            <span>Scroll vertically to explore</span>
            <span className="w-8 h-[1px] bg-midnight/20" />
            <span className="text-accent italic font-medium">Horizontal Experience</span>
          </div>
        </div>

        {/* Horizontal Moving Container */}
        <div className="w-full flex justify-start">
          <motion.div style={{ x }} className="flex gap-12 px-[10vw]">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative shrink-0 w-[85vw] md:w-[650px] h-[550px] bg-white rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden border border-slate-50 flex flex-col group cursor-pointer"
              >
                {/* Image Top */}
                <div className="h-[55%] relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    crossOrigin="anonymous"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                  <div className={`absolute top-8 left-8 w-16 h-16 ${service.bg} ${service.color} flex items-center justify-center rounded-2xl shadow-xl backdrop-blur-sm`}>
                    <service.icon size={32} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content Bottom */}
                <div className="h-[45%] p-12 flex flex-col justify-between">
                  <div>
                    <h3 className="text-4xl font-bold text-midnight mb-4">
                      {service.title}
                    </h3>
                    <p className="text-lg text-midnight/60 leading-relaxed line-clamp-2 mb-6">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <Link
                      to="/services"
                      className="flex items-center gap-3 text-accent font-bold text-lg group/link"
                    >
                      Learn More
                      <ArrowRight size={20} className="group-hover/link:translate-x-2 transition-transform" />
                    </Link>
                    <span className="text-5xl font-black text-midnight/5">0{i + 1}</span>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Final Get in Touch Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative shrink-0 w-[85vw] md:w-[650px] h-[550px] bg-midnight rounded-[3.5rem] shadow-2xl overflow-hidden flex flex-col group cursor-pointer"
            >
              <Link to="/contact" className="absolute inset-0 z-10" />
              <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/20 transition-colors duration-700" />
              
              <div className="h-full p-16 flex flex-col justify-center items-center text-center space-y-10">
                <div className="w-24 h-24 bg-accent/10 rounded-3xl flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-500">
                  <Briefcase size={48} strokeWidth={1.5} />
                </div>
                
                <div className="space-y-6">
                  <h3 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                    Ready to start your <br />
                    <span className="text-accent italic font-light">Next Project?</span>
                  </h3>
                  <p className="text-xl text-white/40 leading-relaxed max-w-md mx-auto">
                    Let's collaborate to create something extraordinary. Click here to reach out to us.
                  </p>
                </div>

                <div className="flex items-center gap-4 text-accent font-bold text-2xl group-hover:gap-6 transition-all">
                  <span>Get in Touch</span>
                  <ArrowRight size={32} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
