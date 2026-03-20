import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, MapPin, Building2, Trees, PawPrint, Landmark } from 'lucide-react'
import { Link } from 'react-router-dom'

const categories = ['All', 'Landscape', 'Zoological Parks', 'Urban Design', 'Tourism Development', 'Religious Architecture']

const projects = [
  {
    id: 'akshardham',
    title: 'Swaminarayan Akshardham',
    category: 'Religious Architecture',
    location: 'New Delhi, India',
    image: 'https://images.unsplash.com/photo-1620171295304-75464e526a4d?q=80&w=2000',
    description: 'A masterpiece of traditional Indian architecture, Akshardham represents a synthesis of ancient design principles and modern engineering.',
    status: 'Completed',
    features: ['Stone Carving', 'Landscaping', '3D Model']
  },
  {
    id: 'surat-zoo',
    title: 'Surat Zoological Park',
    category: 'Zoological Parks',
    location: 'Surat, Gujarat',
    image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=2000',
    description: 'A world-class zoological park designed with modern animal healthcare and immersive visitor experiences.',
    status: 'Completed',
    features: ['Animal Healthcare', 'Visitor Center', 'Eco Trails']
  },
  {
    id: 'thane-masterplan',
    title: 'Thane Urban Masterplan',
    category: 'Urban Design',
    location: 'Thane, Maharashtra',
    image: 'https://images.unsplash.com/photo-1449156001935-d2863fb22690?q=80&w=2000',
    description: 'Specialized master planning focusing on environmental management and sustainable land use.',
    status: 'Planned',
    features: ['Sustainability', 'Land Use', 'Green Infrastructure']
  },
  {
    id: 'heritage-centre',
    title: 'Heritage Interpretation Centre',
    category: 'Tourism Development',
    location: 'Heritage Site, India',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000',
    description: 'Museum-cum-interpretation centre showcasing heritage through modern design and engineering.',
    status: 'Ready to Move',
    features: ['Heritage Focus', 'Interactive Exhibits', 'Acoustic Design']
  }
]

const ProjectsPage = () => {
  const [activeTab, setActiveTab] = useState('All')

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab)

  return (
    <div className="pt-[--header-height] min-h-screen bg-white">
      {/* Header */}
      <section className="bg-midnight py-32 relative overflow-hidden text-white">
        <div className="absolute inset-0 z-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000"
            alt="Portfolio background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent font-semibold tracking-widest uppercase mb-4 block"
          >
            Our Portfolio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold mb-8 leading-tight"
          >
            Exquisite <span className="text-accent italic font-light">Developments</span>
          </motion.h1>
          <p className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            Explore our diverse range of specialized projects spanning landscape architecture, urban design, and iconic tourism destinations.
          </p>
        </div>
      </section>

      {/* Projects Grid with Filter */}
      <section className="py-24">
        <div className="container mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-8 py-3 rounded-full font-bold transition-all ${
                  activeTab === cat 
                  ? 'bg-accent text-white shadow-lg scale-105' 
                  : 'bg-slate-100 text-midnight/40 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <Link
                  to={`/projects/${project.id}`}
                  key={project.id}
                  className="block"
                >
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="group cursor-pointer bg-slate-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
                  >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      crossOrigin="anonymous"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-6 left-6">
                      <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg ${
                        project.status === 'Completed' ? 'bg-green-500 text-white' : 
                        project.status === 'Ready to Move' ? 'bg-blue-500 text-white' : 
                        'bg-white text-midnight'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="absolute bottom-6 left-6 right-6 translate-y-10 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
                      <div className="flex gap-2 flex-wrap">
                        {project.features.map((feat, i) => (
                          <span key={i} className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] rounded-lg font-bold uppercase">
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-8 space-y-4">
                    <div className="flex items-center gap-2 text-accent">
                      <MapPin size={16} />
                      <span className="text-xs font-bold uppercase tracking-widest">{project.location}</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-2xl font-bold text-midnight group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-midnight group-hover:bg-accent group-hover:text-white transition-all">
                        <ArrowUpRight size={20} />
                      </div>
                    </div>
                    <p className="text-midnight/60 text-sm leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                    <div className="pt-4 flex items-center gap-6 text-midnight/40 border-t border-slate-200">
                      <div className="flex items-center gap-2">
                        {project.category === 'Landscape' && <Trees size={18} />}
                        {project.category === 'Zoological Parks' && <PawPrint size={18} />}
                        {project.category === 'Urban Design' && <Building2 size={18} />}
                        {project.category === 'Tourism Development' && <Landmark size={18} />}
                        {project.category === 'Religious Architecture' && <Building2 size={18} />}
                        <span className="text-xs font-bold uppercase tracking-widest">{project.category}</span>
                      </div>
                    </div>
                  </div>
                  </motion.div>
                </Link>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 py-24 text-center">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-midnight mb-8">Have a Project in Mind?</h2>
          <p className="text-midnight/60 mb-12 max-w-xl mx-auto">Our consultants are ready to help you bring your vision to life with integrated design solutions.</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-4 px-12 py-5 bg-midnight text-white font-bold rounded-full hover:bg-accent transition-all group shadow-xl"
          >
            Start a Conversation
            <ArrowUpRight size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </section>
    </div>
  )
}

export default ProjectsPage
