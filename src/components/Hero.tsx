import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden bg-midnight">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://player.vimeo.com/external/370331493.sd.mp4?s=7b908759546059d1f37e58316f44d825c8322c3f&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="container mx-auto relative z-20 text-white px-6">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-accent font-semibold tracking-[0.3em] uppercase mb-6 block"
            >
              Since 1991
            </motion.span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-8 leading-tight">
              Designing <br />
              <span className="text-accent italic font-light">With Purpose</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/80 mb-10 leading-relaxed max-w-2xl">
              Arunkumar Designers & Consultants Pvt. Ltd. (ADCPL) is an integrated design consultancy specialized in master planning, landscape architecture, and environmental design.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <a
                href="#projects"
                className="px-10 py-5 bg-accent text-white font-bold rounded-none btn-clipped hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 group"
              >
                Our Projects
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/about"
                className="px-10 py-5 border-2 border-white text-white font-bold hover:bg-white hover:text-midnight transition-all flex items-center justify-center"
              >
                Our Story
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/40"
      >
        <span className="text-xs uppercase tracking-[0.2em] font-bold">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  )
}

export default Hero
