import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-2/5 relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
            <div className="relative aspect-[4/3] lg:aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1577412647305-991150c7d163?q=80&w=2000"
                alt="Corporate Office"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 bg-white p-6 shadow-xl hidden md:block border-l-4 border-accent">
              <h4 className="text-3xl font-bold text-accent mb-1">35+</h4>
              <p className="text-midnight/60 font-medium uppercase tracking-wider text-xs">Years of Excellence</p>
            </div>
          </motion.div>

          <div className="w-full lg:w-3/5 space-y-10">
            <div>
              <motion.span
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-accent font-semibold tracking-widest uppercase mb-4 block"
              >
                About ADCPL
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-6xl font-bold text-midnight leading-tight"
              >
                An Experience <br />
                <span className="text-accent italic font-light whitespace-nowrap text-5xl md:text-7xl">Like No Other</span>
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-10 space-y-6"
              >
                <p className="text-xl text-midnight/70 leading-relaxed font-medium">
                  Arunkumar Designers & Consultants Pvt Ltd (ADCPL) is a leading design consultancy specializing in architecture, landscape architecture, master planning, and environmental design.
                </p>
                <p className="text-lg text-midnight/60 leading-relaxed">
                  Established with a vision to create sustainable and experiential spaces, we deliver context-responsive and environmentally conscious solutions. Every project is approached holistically, ensuring harmony between built spaces and natural surroundings.
                </p>
              </motion.div>
              
              {/* Read More Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="pt-10"
              >
                <Link
                  to="/about"
                  className="px-12 py-5 bg-accent text-white font-bold rounded-none btn-clipped hover:scale-105 transition-all inline-flex items-center gap-4 group shadow-2xl text-lg"
                >
                  Read Our Story
                  <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
