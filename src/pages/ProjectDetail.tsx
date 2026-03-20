import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Calendar, Layout, User, CheckCircle2 } from 'lucide-react'
import Project3DView from '../components/Project3DView'

// This would ideally come from a central data file
const projectsData: Record<string, any> = {
  'akshardham': {
    title: 'Our Project: Swaminarayan Akshardham',
    location: 'New Delhi, India',
    category: 'Religious Architecture',
    year: '2023',
    client: 'BAPS Swaminarayan Sanstha',
    description: 'A masterpiece of traditional Indian architecture, Akshardham represents a synthesis of ancient design principles and modern engineering. The project features intricate stone carvings, sprawling landscaped gardens, and immersive cultural exhibits that celebrate India’s rich spiritual heritage.',
    image: 'https://images.unsplash.com/photo-1620171295304-75464e526a4d?q=80&w=2000',
    details: [
      'Traditional stone carving and craftsmanship',
      'Sprawling landscape and water features',
      'Thematic cultural exhibitions',
      'Advanced structural engineering for longevity'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1620171295304-75464e526a4d?q=80&w=1000',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000'
    ],
    modelUrl: '/94c0cb1e-1af3-4293-a502-8e47a6219cbe.glb'
  },
  'surat-zoo': {
    title: 'Our Project: Surat Zoological Park',
    location: 'Surat, Gujarat',
    category: 'Zoo Architecture',
    year: '2023',
    client: 'Surat Municipal Corporation',
    description: 'A world-class educational and conservation facility blending nature with advanced architecture. The project involved the master planning and design of specialized animal habitats, a veterinary hospital, and an immersive visitor interpretation centre.',
    image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=2000',
    details: [
      'Modern Zoo Architecture and planning',
      'Immersive animal exhibit design',
      'Specialized animal healthcare facilities',
      'Visitor flow and immersive experience design'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1503919005314-30d93d07d823?q=80&w=1000',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000'
    ]
  },
  'thane-masterplan': {
    title: 'Our Project: Thane Urban Masterplan',
    location: 'Thane, Maharashtra',
    category: 'Urban Design',
    year: '2022',
    client: 'Thane Smart City Ltd',
    description: 'Innovative urban design for a sustainable future, focusing on public spaces and smart infrastructure. We created a comprehensive development guideline that integrates green corridors with modern transit systems.',
    image: 'https://images.unsplash.com/photo-1449156001935-d2863fb22690?q=80&w=2000',
    details: [
      'Land use planning',
      'Urban spatial organization',
      'Streetscape and public realm design',
      'Development guidelines'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?q=80&w=1000',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000'
    ]
  },
  'heritage-centre': {
    title: 'Our Project: Heritage Interpretation Centre',
    location: 'Cultural Site, India',
    category: 'Tourism Development',
    year: '2024',
    client: 'Department of Tourism',
    description: 'Connecting history with modern design through immersive spatial experiences. This project uses projection mapping and interactive exhibits to tell the story of the site heritage while preserving its architectural integrity.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000',
    details: [
      'Tourism master planning',
      'Musical fountains & water features',
      'Projection mapping environments',
      'Visitor experience design'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000',
      'https://images.unsplash.com/photo-1503919005314-30d93d07d823?q=80&w=1000'
    ]
  }
}

const ProjectDetail = () => {
  const { id } = useParams()
  const project = id ? projectsData[id] : null

  if (!project) {
    return (
      <div className="pt-32 pb-20 container mx-auto text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-4xl font-bold text-midnight mb-6">Project Not Found</h2>
        <Link to="/projects" className="text-accent font-bold hover:underline flex items-center gap-2">
          <ArrowLeft size={20} /> Back to Projects
        </Link>
      </div>
    )
  }

  return (
    <div className="pt-[--header-height] min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
        
        <div className="container mx-auto relative z-10 h-full flex flex-col justify-end pb-20 px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <Link to="/projects" className="text-white/80 hover:text-white flex items-center gap-2 mb-6 transition-colors">
              <ArrowLeft size={20} /> Back to Projects
            </Link>
            <span className="inline-block px-4 py-1 bg-accent text-white text-sm font-bold tracking-widest uppercase">
              {project.category}
            </span>
            <h1 className="text-5xl md:text-8xl font-bold text-white leading-tight">
              {project.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Project Info Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-midnight">Overview</h2>
                <p className="text-xl text-midnight/60 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-midnight">Project Highlights</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.details.map((detail: string, i: number) => (
                    <div key={i} className="flex items-start gap-4 p-6 bg-slate-50 rounded-2xl group hover:bg-white hover:shadow-xl transition-all duration-300">
                      <CheckCircle2 className="text-accent shrink-0 mt-1" size={24} />
                      <span className="text-lg font-medium text-midnight/70">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {project.modelUrl && (
                <div className="space-y-8">
                  <h3 className="text-2xl font-bold text-midnight">3D Visualization</h3>
                  <div className="h-[500px] w-full">
                    <Project3DView modelUrl={project.modelUrl} />
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Stats */}
            <div className="lg:col-span-1">
              <div className="bg-midnight p-10 rounded-[2rem] text-white space-y-10 sticky top-32">
                <h3 className="text-2xl font-bold border-b border-white/10 pb-6">Project Info</h3>
                
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-accent">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 uppercase font-bold tracking-widest">Location</p>
                      <p className="text-lg font-bold">{project.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-accent">
                      <Calendar size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 uppercase font-bold tracking-widest">Completion Year</p>
                      <p className="text-lg font-bold">{project.year}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-accent">
                      <User size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 uppercase font-bold tracking-widest">Client</p>
                      <p className="text-lg font-bold">{project.client}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-accent">
                      <Layout size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 uppercase font-bold tracking-widest">Expertise</p>
                      <p className="text-lg font-bold">{project.category}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-midnight mb-4">Project Gallery</h2>
            <p className="text-midnight/40">Curated visuals showing the design and execution process.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {project.gallery.map((img: string, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-lg group"
              >
                <img 
                  src={img} 
                  alt={`Gallery ${i}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Steps CTA */}
      <section className="py-32 bg-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-bold text-midnight mb-12">
            Have a similar <br />
            <span className="text-accent italic font-light">Project in Mind?</span>
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-4 px-12 py-5 bg-accent text-white font-bold rounded-full hover:bg-midnight transition-all group shadow-2xl"
          >
            Start a Conversation
            <CheckCircle2 size={24} className="group-hover:scale-110 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default ProjectDetail
