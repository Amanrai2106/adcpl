import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const ConnectiveSection = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Path draws from 0.1 to 0.7 scroll progress
  const pathLength = useTransform(scrollYProgress, [0.1, 0.7], [0, 1])
  // Arrow head (V-shape) appears only after path is nearly done (0.65 to 0.75)
  const headOpacity = useTransform(scrollYProgress, [0.65, 0.75], [0, 1])
  const headScale = useTransform(scrollYProgress, [0.65, 0.75], [0.5, 1])
  
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5])

  return (
    <div ref={containerRef} className="relative h-[600px] bg-[#F9F8F3] flex flex-col items-center justify-center overflow-hidden">
      {/* Background Decorative Text */}
      <motion.div 
        style={{ opacity: useTransform(scrollYProgress, [0.2, 0.5], [0, 0.02]) }}
        className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
      >
        <span className="text-[20vw] font-serif font-black text-midnight whitespace-nowrap">
          ADCPL
        </span>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center">
        <motion.svg
          width="240"
          height="400"
          viewBox="0 0 240 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-accent/40"
          style={{ opacity, rotate }}
        >
          {/* Artistic Hand-drawn path matching the reference image */}
          <motion.path
            d="M120 20 
               C 120 20, 180 60, 180 120 
               C 180 180, 40 140, 40 220 
               C 40 300, 140 280, 140 340 
               C 140 370, 125 385, 120 400"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ pathLength }}
          />
          
          {/* Arrow head - hand drawn style - animates at the end */}
          <motion.path
            d="M100 385 L120 400 L140 385"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ 
              opacity: headOpacity,
              scale: headScale,
              originX: "120px",
              originY: "400px"
            }}
          />
        </motion.svg>
      </div>

      {/* Side Decorative Lines */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 h-32 w-[1px] bg-gradient-to-b from-transparent via-accent/20 to-transparent" />
      <div className="absolute right-10 top-1/2 -translate-y-1/2 h-32 w-[1px] bg-gradient-to-b from-transparent via-accent/20 to-transparent" />
    </div>
  )
}

export default ConnectiveSection
