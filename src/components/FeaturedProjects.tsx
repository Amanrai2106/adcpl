import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, MapPin, Building2, Trees, PawPrint } from 'lucide-react'
import { Link } from 'react-router-dom'

const categories = ['All', 'Landscape', 'Zoo & Aquarium', 'Master Planning']

const projects = [
  {
    id: 1,
    title: 'Modern Public Zoo',
    category: 'Zoo & Aquarium',
    location: 'Surat, Gujarat',
    image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=2000',
    description: 'A world-class zoological park designed with modern animal healthcare and immersive visitor experiences.',
    status: 'Completed',
    features: ['Animal Healthcare', 'Visitor Center', 'Eco Trails']
  },
  {
    id: 2,
    title: 'Public Aquarium Project',
    category: 'Zoo & Aquarium',
    location: 'International Geography',
    image: 'https://images.unsplash.com/photo-1524397057410-1e775ed476f3?q=80&w=2000',
    description: 'Complete project from concept designing to execution with advanced filtration and acrylic expertise.',
    status: 'In Progress',
    features: ['Acrylic Expertise', 'Life Support Systems', 'Themed Displays']
  },
  {
    id: 3,
    title: 'Urban Master Plan',
    category: 'Master Planning',
    location: 'Thane, Maharashtra',
    image: 'https://images.unsplash.com/photo-1449156001935-d2863fb22690?q=80&w=2000',
    description: 'Specialized master planning focusing on environmental management and sustainable land use.',
    status: 'Planned',
    features: ['Sustainability', 'Land Use', 'Green Infrastructure']
  },
  {
    id: 4,
    title: 'Premium Resort Landscape',
    category: 'Landscape',
    location: 'Goa, India',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2000',
    description: 'Transforming land to skillfully merge the natural with the manmade for an exquisite resort experience.',
    status: 'Completed',
    features: ['Tropical Design', 'Water Features', 'Night Lighting']
  },
  {
    id: 5,
    title: 'City Center Park',
    category: 'Landscape',
    location: 'Mumbai, Maharashtra',
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?q=80&w=2000',
    description: 'Enhancing the quality of public space through aesthetic value and functional urban landscape design.',
    status: 'Completed',
    features: ['Urban Oasis', 'Play Areas', 'Walkways']
  },
  {
    id: 6,
    title: 'Tourism Interpretation Centre',
    category: 'Master Planning',
    location: 'Heritage Site, India',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000',
    description: 'Museum-cum-Interpretation centre showcasing heritage through modern design and engineering.',
    status: 'Ready to Move',
    features: ['Heritage Focus', 'Interactive Exhibits', 'Acoustic Design']
  }
]

const FeaturedProjects = () => {
  const [activeTab, setActiveTab] = useState('All')

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab)

  return (
    <section id="projects" className="py-32 bg-white">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-accent font-semibold tracking-widest uppercase mb-4 block"
            >
              Our Portfolio
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold text-midnight leading-tight"
            >
              Exquisite ADCPL <br />
              <span className="text-accent italic font-light">Developments</span>
            </motion.h2>
          </div>
          
          <div className="flex flex-wrap gap-4">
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
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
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
                      {project.category === 'Zoo & Aquarium' && <PawPrint size={18} />}
                      {project.category === 'Master Planning' && <Building2 size={18} />}
                      <span className="text-xs font-bold uppercase tracking-widest">{project.category}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-4 px-12 py-5 bg-midnight text-white font-bold rounded-full hover:bg-accent transition-all group shadow-xl"
          >
            View All Projects
            <ArrowUpRight size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedProjects
