import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Phone, Mail, MapPin } from 'lucide-react'

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    project: '',
    message: ''
  })

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    // Simulate API call
    setTimeout(() => {
      setStatus('success')
      setFormData({ name: '', email: '', phone: '', project: '', message: '' })
    }, 2000)
  }

  return (
    <section id="contact" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-24">
          <div className="w-full lg:w-1/3 space-y-12">
            <div>
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-accent font-semibold tracking-widest uppercase mb-4 block"
              >
                Get In Touch
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-6xl font-bold text-midnight leading-tight"
              >
                Let's Start a <br />
                <span className="text-accent italic font-light">Conversation</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-8 text-xl text-midnight/60 leading-relaxed"
              >
                Have questions about our integrated design solutions? Our expert team is here to assist you.
              </motion.p>
            </div>

            <div className="space-y-8">
              {[
                { icon: Phone, label: 'Call Us', value: '+91-22-2173 2039' },
                { icon: Mail, label: 'Email Us', value: 'studio@arunkumardesigners.com' },
                { icon: MapPin, label: 'Visit Us', value: 'A1/102, Raunak Park, Pokhran Road No. 2, Thane (W) - 400 610' }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-14 h-14 bg-slate-50 flex items-center justify-center rounded-full text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-midnight/40 uppercase tracking-widest">{item.label}</p>
                    <p className="text-xl font-bold text-midnight">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-2/3 bg-slate-50 p-12 rounded-3xl relative"
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20"
              >
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg">
                  <Send size={40} />
                </div>
                <h3 className="text-3xl font-bold text-midnight">Thank You!</h3>
                <p className="text-xl text-midnight/60">Your inquiry has been sent successfully. <br /> Our design consultants will contact you shortly.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-8 py-3 bg-midnight text-white font-bold rounded-lg hover:bg-opacity-90 transition-all"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-midnight uppercase tracking-widest">Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Your Name"
                      className="w-full bg-white px-6 py-4 rounded-xl border border-slate-200 outline-none focus:border-accent transition-colors"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-midnight uppercase tracking-widest">Email Address</label>
                    <input
                      required
                      type="email"
                      placeholder="email@example.com"
                      className="w-full bg-white px-6 py-4 rounded-xl border border-slate-200 outline-none focus:border-accent transition-colors"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-midnight uppercase tracking-widest">Phone Number</label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 XXX XXX XXXX"
                      className="w-full bg-white px-6 py-4 rounded-xl border border-slate-200 outline-none focus:border-accent transition-colors"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-midnight uppercase tracking-widest">Service Interest</label>
                    <select
                      required
                      className="w-full bg-white px-6 py-4 rounded-xl border border-slate-200 outline-none focus:border-accent transition-colors appearance-none"
                      value={formData.project}
                      onChange={(e) => setFormData({...formData, project: e.target.value})}
                    >
                      <option value="">Select Service</option>
                      <option value="landscape-architecture">Landscape Architecture</option>
                      <option value="urban-design">Urban Design</option>
                      <option value="zoological-parks">Zoological Parks</option>
                      <option value="tourism-development">Tourism Development</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-midnight uppercase tracking-widest">Project Details</label>
                  <textarea
                    rows={5}
                    placeholder="Briefly describe your project requirements..."
                    className="w-full bg-white px-6 py-4 rounded-xl border border-slate-200 outline-none focus:border-accent transition-colors resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className={`w-full py-5 bg-primary text-white font-bold rounded-xl shadow-xl flex items-center justify-center gap-3 group hover:bg-opacity-95 transition-all ${status === 'submitting' ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
