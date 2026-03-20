import { motion } from 'framer-motion'
import { Leaf, Users, Zap, CheckCircle2, Globe } from 'lucide-react'

const PhilosophySection = () => {
  const principles = [
    { icon: Leaf, title: 'Respect for natural systems', desc: 'Designing in harmony with the environment.' },
    { icon: Globe, title: 'Context-driven design', desc: 'Solutions tailored to local surroundings.' },
    { icon: Users, title: 'Collaboration & Innovation', desc: 'Working together to push boundaries.' },
    { icon: Zap, title: 'Precision & Execution', desc: 'Accuracy in every phase of the project.' },
    { icon: CheckCircle2, title: 'Sustainable Environments', desc: 'Future-ready and eco-friendly spaces.' }
  ]

  return (
    <section className="py-32 bg-white text-midnight overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="w-full lg:w-1/2 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-accent font-semibold tracking-widest uppercase mb-4 block">Our Philosophy</span>
              <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                Design in <br />
                <span className="text-accent italic font-light">Harmony</span>
              </h2>
              <p className="text-xl text-midnight/60 leading-relaxed max-w-xl">
                Our philosophy is rooted in the belief that design should exist in harmony with nature and human experience. 
                We aim to create spaces that are functional, sustainable, and timeless.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {principles.slice(0, 4).map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-4 p-6 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 group border border-slate-100"
                >
                  <div className="p-3 bg-accent/10 rounded-xl text-accent group-hover:bg-accent group-hover:text-white transition-all">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-midnight">{item.title}</h4>
                    <p className="text-sm text-midnight/40">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Animated rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-accent/10 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 border-2 border-midnight/5 rounded-full border-dashed"
              />
              
              <div className="absolute inset-0 flex items-center justify-center p-12">
                <div className="w-full h-full bg-accent/5 rounded-full flex items-center justify-center backdrop-blur-3xl relative overflow-hidden border border-accent/10">
                   <img 
                    src="https://images.unsplash.com/photo-1518005020470-588a0c30ac40?q=80&w=1000"
                    alt=""
                    className="w-full h-full object-cover rounded-full opacity-40 grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-white/90 z-0" />
                  <div className="absolute inset-0 z-10 flex items-center justify-center p-8">
                    <motion.p 
                      variants={{
                        hidden: { opacity: 1 },
                        visible: {
                          opacity: 1,
                          transition: {
                            staggerChildren: 0.15,
                          },
                        },
                      }}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="text-2xl md:text-3xl font-bold italic text-midnight text-center leading-relaxed max-w-[90%]"
                    >
                      {"\"Design is not merely construction — it is the creation of meaningful experiences.\"".split(" ").map((word, i) => (
                        <motion.span
                          key={i}
                          variants={{
                            hidden: { opacity: 0, scale: 0.8, y: 5 },
                            visible: { opacity: 1, scale: 1, y: 0 },
                          }}
                          className="inline-block mr-2 last:mr-0"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </motion.p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default PhilosophySection
