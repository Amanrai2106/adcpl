import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Project3DView from './Project3DView'

const showcaseProjects = [
  {
    id: 'akshardham',
    title: 'Swaminarayan Akshardham',
    location: 'New Delhi, India',
    tags: ['Religious Architecture', 'Stone Carving', 'Heritage'],
    bgImage: 'https://images.unsplash.com/photo-1620171295304-75464e526a4d?q=80&w=2000',
    insetImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000',
    modelUrl: '/94c0cb1e-1af3-4293-a502-8e47a6219cbe.glb'
  },
  {
    id: 'surat-zoo',
    title: 'Surat Zoological Park',
    location: 'Surat, Gujarat',
    tags: ['Zoo Architecture', 'Animal Healthcare', 'Sustainability'],
    bgImage: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=2000',
    insetImage: 'https://images.unsplash.com/photo-1503919005314-30d93d07d823?q=1000',
  },
  {
    id: 'thane-masterplan',
    title: 'Thane Urban Masterplan',
    location: 'Thane, Maharashtra',
    tags: ['Urban Design', 'Smart Infrastructure', 'Public Space'],
    bgImage: 'https://images.unsplash.com/photo-1449156001935-d2863fb22690?q=80&w=2000',
    insetImage: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?q=80&w=1000',
  },
  {
    id: 'heritage-centre',
    title: 'Heritage Interpretation Centre',
    location: 'Cultural Site, India',
    tags: ['Tourism', 'Museum Design', 'Acoustics'],
    bgImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000',
    insetImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000',
  }
]

const ProjectItem = ({ project, index }: { project: typeof showcaseProjects[0], index: number }) => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Stacking/Unfolding effects
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"])
  const insetY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.8])
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1])

  return (
    <div ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden sticky top-0">
      {/* Featured Works Label */}
      <div className="absolute top-12 left-0 w-full z-20 flex justify-center">
        <motion.span
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent font-semibold tracking-[0.3em] uppercase bg-midnight/20 backdrop-blur-sm px-6 py-2 rounded-full border border-white/10"
        >
          Featured Works
        </motion.span>
      </div>

      {/* Background Image */}
      <motion.div 
        style={{ y, opacity, scale }}
        className="absolute inset-0 w-full h-full"
      >
        <img 
          src={project.bgImage} 
          alt={project.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      {/* Content Overlay */}
      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              {project.title}
            </h2>
            <p className="text-xl text-white/60 font-medium tracking-wide">
              {project.location}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {project.tags.map((tag, i) => (
              <span 
                key={i} 
                className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm font-medium border border-white/20"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link 
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-4 px-8 py-4 bg-white text-midnight font-bold rounded-full hover:bg-accent hover:text-white transition-all group shadow-2xl"
          >
            View Project
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Inset Model/Image */}
        <motion.div
          style={{ y: insetY }}
          className="relative aspect-square w-full max-w-lg mx-auto rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/10"
        >
          {project.modelUrl ? (
            <div className="w-full h-full">
              <Project3DView modelUrl={project.modelUrl} />
            </div>
          ) : (
            <img 
              src={project.insetImage} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
          )}
        </motion.div>
      </div>
    </div>
  )
}

const ProjectShowcase = () => {
  return (
    <section id="projects" className="relative bg-midnight">
      {showcaseProjects.map((project, index) => (
        <ProjectItem key={index} project={project} index={index} />
      ))}
    </section>
  )
}

export default ProjectShowcase
