import { motion } from 'framer-motion'
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const testimonials = [
  {
    name: 'Dr. Ramesh Kumar',
    role: 'Zoo Director',
    content: 'ADCPL transformed our public zoo into a world-class educational facility. Their expertise in animal healthcare and visitor flow is exceptional.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
    rating: 5
  },
  {
    name: 'Amit Shah',
    role: 'Real Estate Developer',
    content: 'We have collaborated with ADCPL on multiple master planning projects. Their landscape architecture consistently adds immense value to our properties.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop',
    rating: 5
  },
  {
    name: 'Anjali Verma',
    role: 'Tourism Consultant',
    content: 'Their design for our heritage interpretation centre was brilliant. They skillfully merged the natural environment with modern architectural elements.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop',
    rating: 5
  }
]

const Testimonials = () => {
  const [active, setActive] = useState(0)

  const next = () => setActive((prev) => (prev + 1) % testimonials.length)
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="py-32 bg-white overflow-hidden relative">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute top-10 left-10 text-[20vw] font-black select-none">TRUST</div>
        <div className="absolute bottom-10 right-10 text-[20vw] font-black select-none">ADCPL</div>
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          {/* Left Side: Header & Navigation */}
          <div className="w-full lg:w-1/3 space-y-12 text-center lg:text-left">
            <div>
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-accent font-semibold tracking-[0.2em] uppercase mb-4 block"
              >
                Client Stories
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-5xl md:text-7xl font-bold text-midnight leading-tight"
              >
                Voices of <br />
                <span className="text-accent italic font-light">Excellence</span>
              </motion.h2>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-6">
              <button
                onClick={prev}
                className="w-16 h-16 rounded-full border border-midnight/10 flex items-center justify-center hover:bg-midnight hover:text-white transition-all duration-500 group"
              >
                <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <button
                onClick={next}
                className="w-16 h-16 rounded-full bg-accent text-white flex items-center justify-center hover:bg-midnight transition-all duration-500 group shadow-xl shadow-accent/20"
              >
                <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="flex justify-center lg:justify-start gap-2">
              {testimonials.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === active ? 'w-12 bg-accent' : 'w-3 bg-midnight/10'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Side: Animated Card */}
          <div className="w-full lg:w-2/3 relative">
            <div className="relative z-10">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.9, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="bg-slate-50 p-12 md:p-20 rounded-[3rem] relative overflow-hidden group"
              >
                <Quote size={120} className="absolute -top-6 -right-6 text-accent/5 group-hover:text-accent/10 transition-colors" />
                
                <div className="relative z-10 space-y-10">
                  <div className="flex gap-1 text-accent">
                    {[...Array(testimonials[active].rating)].map((_, i) => (
                      <Star key={i} size={20} fill="currentColor" />
                    ))}
                  </div>

                  <p className="text-2xl md:text-3xl font-medium text-midnight leading-relaxed italic">
                    "{testimonials[active].content}"
                  </p>

                  <div className="flex items-center gap-6 pt-10 border-t border-midnight/5">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500">
                      <img
                        src={testimonials[active].image}
                        alt={testimonials[active].name}
                        className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                      />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-midnight">{testimonials[active].name}</h4>
                      <p className="text-accent font-medium uppercase tracking-widest text-sm">{testimonials[active].role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Stacked effect background cards */}
              <div className="absolute top-6 left-6 w-full h-full bg-midnight/5 rounded-[3rem] -z-10 translate-x-4 translate-y-4" />
              <div className="absolute top-6 left-6 w-full h-full bg-accent/5 rounded-[3rem] -z-20 translate-x-8 translate-y-8" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
