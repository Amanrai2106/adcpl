import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stage, useGLTF } from '@react-three/drei'
import { Suspense } from 'react'

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} />
}

const Project3DView = ({ modelUrl }: { modelUrl: string }) => {
  return (
    <div className="w-full h-full bg-slate-100 rounded-[2rem] overflow-hidden relative group">
      <div className="absolute top-6 left-6 z-10">
        <span className="px-4 py-2 bg-white/80 backdrop-blur-md rounded-full text-xs font-bold text-midnight shadow-sm border border-slate-200">
          Interactive 3D Model
        </span>
      </div>
      
      <Canvas shadows camera={{ position: [0, 0, 150], fov: 40 }}>
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6}>
            <Model url={modelUrl} />
          </Stage>
          <OrbitControls autoRotate enableZoom={true} />
        </Suspense>
      </Canvas>
      
      <div className="absolute bottom-6 right-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <p className="text-xs text-midnight/40 font-medium bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full">
          Drag to rotate • Scroll to zoom
        </p>
      </div>
    </div>
  )
}

export default Project3DView
