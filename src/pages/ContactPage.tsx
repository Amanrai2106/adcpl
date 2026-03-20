import { useEffect } from 'react'
import { motion } from 'framer-motion'
import ContactForm from '../components/ContactForm'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const ContactPage = () => {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="pt-[--header-height] min-h-screen bg-white">
      {/* Contact Page Header */}
      <section className="bg-midnight py-32 relative overflow-hidden text-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-midnight z-10" />
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
            alt="ADCPL Office"
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        
        <div className="container mx-auto relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-accent font-semibold tracking-widest uppercase mb-4 block">
              Contact Us
            </span>
            <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-tight">
              Get In <span className="text-accent italic font-light">Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/60 leading-relaxed">
              We're here to help you bring your design vision to life. <br />
              Connect with our consultants today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Section */}
      <ContactForm />

      {/* Additional Info / Google Map Placeholder */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MapPin, label: 'Thane Office', value: 'A1/102, Raunak Park, Thane (W) - 400 610, Maharashtra, India.' },
              { icon: Phone, label: 'Call Us', value: '+91-22-2173 2039 / +91 85910 73332' },
              { icon: Mail, label: 'Email Support', value: 'studio@arunkumardesigners.com' },
              { icon: Clock, label: 'Working Hours', value: 'Mon - Sat: 10:00 AM - 7:00 PM' }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group flex flex-col h-full"
              >
                <div className="w-14 h-14 bg-slate-50 flex items-center justify-center rounded-xl text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-all shrink-0">
                  <item.icon size={28} />
                </div>
                <div className="flex-grow">
                  <h4 className="text-lg font-bold text-midnight mb-2 uppercase tracking-widest">{item.label}</h4>
                  <p className="text-midnight/60 text-md leading-relaxed break-words">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Google Map Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 h-[500px] w-full bg-slate-200 rounded-3xl overflow-hidden shadow-2xl relative group border-8 border-white"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.581424143431!2d72.9644163758351!3d19.25158104621444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7bb0ef6600001%3A0x2906ecba60eb009!2sRaunak%20Park!5e0!3m2!1sen!2sin!4v1711033500000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="ADCPL Office Location"
              className="grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
            ></iframe>
            
            <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-white/20 max-w-sm pointer-events-none">
              <h4 className="text-xl font-bold text-midnight mb-2">Main Office</h4>
              <p className="text-midnight/60 text-sm leading-relaxed">
                A1/102, Raunak Park, Pokhran Road No. 2, <br /> 
                Thane West, Maharashtra 400610
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
