import { motion } from 'framer-motion'
import { Award, Globe, Building2, Users, User, UserCheck, Settings, Shield, Target, Eye, ShieldCheck, PenTool, CheckCircle2 } from 'lucide-react'

const team = [
  {
    name: 'Arunkumar',
    role: 'Founder & Principal Consultant',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000',
    bio: 'Arunkumar represents his artistic vision and passion through design that connects art, nature, and human experience. His philosophy is built around the belief that architecture and landscape evolve as a unified expression of the five natural elements.',
    highlights: ['Waterfront Development of Masai Mara River', 'Akshardham & Swaminarayan Temples', 'Lavasa Township']
  },
  {
    name: 'Gouri Arunkumar',
    role: 'Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000',
    bio: 'Gouri Arunkumar brings over 35 years of professional experience in horticulture, environmental conservation, and sustainable landscape practices. Her scientific approach strengthens the firm’s environmentally responsible design.',
    highlights: ['B.Sc. Agriculture (Horticulture)', 'Organic herbal cultivation initiatives', 'International exposure in West Germany']
  },
  {
    name: 'Deepak Kanulkar',
    role: 'Director (Commercial & Public Affairs)',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000',
    bio: 'Deepak is a seasoned Public Affairs professional with more than 25 years of experience. At ADCPL, he leads Commercial Strategy, Public Affairs, and Project Execution functions.',
    highlights: ['25+ Years Experience', 'Advised over 125 clients', 'Stakeholder Engagement expert']
  },
  {
    name: 'Suhas Bambulkar',
    role: 'Senior Designer',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000',
    bio: 'Suhas brings over 30 years of experience in design implementation and coordination across hospitality, commercial, and industrial projects, ensuring design integrity and quality standards.',
    highlights: ['30+ Years Experience', 'Design Implementation expert', 'Quality standard management']
  }
]

const AboutPage = () => {
  return (
    <div className="pt-[--header-height] min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-midnight py-32 relative overflow-hidden text-white">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000"
            alt="ADCPL Studio"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto relative z-10 px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent font-semibold tracking-widest uppercase mb-4 block"
          >
            Our Legacy
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold mb-8 leading-tight"
          >
            35 Years of <br />
            <span className="text-accent italic font-light">Design Excellence</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/60 max-w-2xl leading-relaxed"
          >
            Arunkumar Designers & Consultants Pvt Ltd (ADCPL) is a leading design consultancy specializing in architecture, landscape architecture, master planning, and environmental design.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl font-bold text-midnight leading-tight">
                Transforming Land into <span className="text-accent italic font-light">Masterpieces</span>
              </h2>
              <p className="text-lg text-midnight/60 leading-relaxed">
                Established with a vision to create sustainable and experiential spaces, the firm has successfully delivered projects across diverse sectors including tourism, religious developments, zoological parks, public environments, and urban developments.
              </p>
              <p className="text-lg text-midnight/60 leading-relaxed">
                Our multidisciplinary team combines creative thinking with technical expertise to deliver context-responsive and environmentally conscious solutions. Every project is approached holistically, ensuring harmony between built spaces and natural surroundings.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2000"
                alt="Office Interior"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Philosophy Section */}
          <div className="mb-32 bg-slate-50 p-12 lg:p-20 rounded-[3rem]">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-midnight mb-6">Our Philosophy</h2>
              <p className="text-xl text-midnight/60 italic leading-relaxed">
                "Our philosophy is rooted in the belief that design should exist in harmony with nature and human experience. We aim to create spaces that are functional, sustainable, and timeless."
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'Respect for natural systems', icon: Target },
                { title: 'Context-driven design approach', icon: Eye },
                { title: 'Collaboration and innovation', icon: Users },
                { title: 'Precision in planning and execution', icon: ShieldCheck },
                { title: 'Sustainable and future-ready', icon: PenTool },
                { title: 'Creating meaningful experiences', icon: CheckCircle2 }
              ].map((p, i) => (
                <div key={i} className="p-8 bg-white rounded-2xl flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-accent"><p.icon size={32} /></div>
                  <h4 className="font-bold text-midnight leading-tight">{p.title}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Core Team */}
          <div>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-accent font-semibold tracking-widest uppercase mb-4 block">Leadership</span>
              <h2 className="text-4xl md:text-6xl font-bold text-midnight">Our Core <span className="text-accent italic font-light">Team</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {team.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-slate-50 p-10 rounded-3xl space-y-6 hover:shadow-xl transition-all border border-slate-100"
                >
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
                    <div className="w-32 h-32 sm:w-40 sm:h-40 shrink-0 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white rotate-3 group-hover:rotate-0 transition-transform duration-500">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                      />
                    </div>
                    <div className="text-center sm:text-left">
                      <h3 className="text-2xl font-bold text-midnight leading-tight">{member.name}</h3>
                      <p className="text-accent font-medium mt-1">{member.role}</p>
                    </div>
                  </div>
                  <p className="text-midnight/60 leading-relaxed">{member.bio}</p>
                  <div className="pt-4 border-t border-midnight/5">
                    <p className="text-sm font-bold text-midnight uppercase tracking-wider mb-3">Key Highlights:</p>
                    <div className="flex flex-wrap gap-2">
                      {member.highlights.map((h, i) => (
                        <span key={i} className="px-3 py-1 bg-white rounded-full text-xs font-medium text-midnight/60 border border-midnight/5">
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Achievements */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: Award, label: 'Years of Experience', value: '35+' },
              { icon: Building2, label: 'Projects Completed', value: '250+' },
              { icon: Globe, label: 'Global Geographies', value: '12+' },
              { icon: Users, label: 'Expert Consultants', value: '50+' }
            ].map((stat, idx) => (
              <div key={idx} className="text-center space-y-4">
                <div className="text-accent flex justify-center">
                  <stat.icon size={40} strokeWidth={1.5} />
                </div>
                <h3 className="text-4xl font-bold text-midnight">{stat.value}</h3>
                <p className="text-midnight/40 font-semibold uppercase tracking-widest text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
