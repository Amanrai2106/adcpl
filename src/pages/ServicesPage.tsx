import { motion } from 'framer-motion'
import { Trees, Building, PawPrint, Landmark, CheckCircle2, LayoutGrid, Droplets, Sparkles, Home, Briefcase, Palette, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const serviceCategories = [
  {
    title: 'Architecture Design',
    icon: Building,
    description: 'Designing functional and aesthetically refined built environments aligned with context, climate, and user requirements.',
    details: [
      'Concept & schematic design',
      'Architectural planning',
      'Built-form development',
      'Design coordination'
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000'
  },
  {
    title: 'Landscape Architecture',
    icon: Trees,
    description: 'Creating outdoor environments that strengthen the relationship between people and nature.',
    details: [
      'Landscape master planning',
      'Public open spaces & recreation design',
      'Hardscape and softscape planning',
      'Ecological landscape development'
    ],
    image: 'https://images.unsplash.com/photo-1558905619-17154744673f?q=80&w=2000'
  },
  {
    title: 'Master Planning & Urban Design',
    icon: LayoutGrid,
    description: 'Strategic planning solutions for large-scale developments and urban environments.',
    details: [
      'Land use planning',
      'Urban spatial organization',
      'Streetscape and public realm design',
      'Development guidelines'
    ],
    image: 'https://images.unsplash.com/photo-1449156001935-d2863fb22690?q=80&w=2000'
  },
  {
    title: 'Project Management Consultancy',
    icon: Briefcase,
    description: 'Ensuring efficient execution through structured planning and coordination.',
    details: [
      'Project planning & monitoring',
      'Technical supervision',
      'Quality and timeline management',
      'Execution coordination'
    ],
    image: 'https://images.unsplash.com/photo-1507537297325-5f8504bd16c5?q=80&w=2000'
  },
  {
    title: 'Zoological Park Design',
    icon: PawPrint,
    description: 'Specialized expertise in designing immersive and environmentally responsible zoological environments.',
    details: [
      'Habitat design & planning',
      'Interpretation centres',
      'Visitor circulation planning',
      'Themed environmental spaces'
    ],
    image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=2000'
  },
  {
    title: 'Tourism Development Projects',
    icon: Landmark,
    description: 'Creating experiential destinations integrating storytelling, technology, and landscape design.',
    details: [
      'Tourism master planning',
      'Musical fountains & water features',
      'Projection mapping environments',
      'Visitor experience design'
    ],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000'
  },
  {
    title: 'Interior Design',
    icon: Palette,
    description: 'Designing interiors that enhance identity, functionality, and spatial comfort.',
    details: [
      'Interior concept design',
      'Space planning',
      'Material & finish selection',
      'Experience-oriented interiors'
    ],
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000'
  }
]

const ServicesPage = () => {
  return (
    <div className="pt-[--header-height] min-h-screen bg-white">
      {/* Header */}
      <section className="bg-midnight py-32 relative overflow-hidden text-white">
        <div className="absolute inset-0 z-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000"
            alt="Design background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent font-semibold tracking-widest uppercase mb-4 block"
          >
            Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold mb-8 leading-tight"
          >
            Design <span className="text-accent italic font-light">Without Limits</span>
          </motion.h1>
          <p className="text-xl md:text-2xl text-white/60 max-w-2xl leading-relaxed">
            Integrated consultancy services covering planning, design, and project execution across architecture, landscape, master planning, and specialized infrastructure.
          </p>
        </div>
      </section>

      {/* Services Detail List */}
      <section className="py-24">
        <div className="container mx-auto space-y-32">
          {serviceCategories.map((service, idx) => (
            <div key={idx} className={`flex flex-col lg:flex-row gap-20 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="w-full lg:w-1/2 space-y-8"
              >
                <div className="w-16 h-16 bg-slate-50 flex items-center justify-center rounded-2xl text-accent mb-6 shadow-sm">
                  <service.icon size={32} />
                </div>
                <h2 className="text-4xl font-bold text-midnight leading-tight">
                  {service.title}
                </h2>
                <p className="text-xl text-midnight/60 leading-relaxed">
                  {service.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.details.map((detail, i) => (
                    <div key={i} className="flex items-start gap-3 group">
                      <CheckCircle2 size={20} className="text-accent mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="text-midnight/70 font-medium">{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-full lg:w-1/2 relative group"
              >
                <div className="absolute inset-0 bg-accent/10 rounded-3xl -rotate-3 group-hover:rotate-0 transition-transform duration-500" />
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    crossOrigin="anonymous"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Grid */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-midnight mb-6">Why Choose ADCPL?</h2>
            <p className="text-midnight/60">Our multidisciplinary approach ensures that every aspect of your project is handled by world-class specialists.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-12">
            {[
              { icon: LayoutGrid, title: 'Integrated Approach', desc: 'A one-stop solution from initial concept design to final execution and AMC.' },
              { icon: Droplets, title: 'Expert Engineering', desc: 'Specialized in-house teams for advanced filtration, lighting, and life support systems.' },
              { icon: Sparkles, title: 'Aesthetic & Functional', desc: 'Enhancing space quality while ensuring maximum functionality and aesthetic value.' }
            ].map((f, i) => (
              <div key={i} className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
                <div className="w-14 h-14 bg-slate-50 flex items-center justify-center rounded-xl text-accent mx-auto mb-6">
                  <f.icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-midnight mb-3">{f.title}</h4>
                <p className="text-midnight/60 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Get in Touch CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 text-center"
          >
            <div className="bg-midnight rounded-[3rem] p-12 md:p-20 relative overflow-hidden group">
              {/* Background accent glow */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/20 transition-colors duration-700" />
              
              <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                <h3 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                  Ready to start your <br />
                  <span className="text-accent italic font-light">Next Project?</span>
                </h3>
                <p className="text-xl text-white/60 leading-relaxed">
                  Let's collaborate to create something extraordinary. Our team is ready to bring your vision to life.
                </p>
                <div className="pt-6">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-4 px-12 py-5 bg-accent text-white font-bold rounded-full hover:bg-white hover:text-midnight transition-all group/btn shadow-2xl shadow-accent/20"
                  >
                    Get in Touch
                    <ArrowRight size={24} className="group-hover/btn:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
