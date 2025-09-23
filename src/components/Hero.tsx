'use client'

import Link from 'next/link'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

const Hero = () => {
  const [heroRef, isHeroVisible] = useScrollAnimation(0.1)

  return (
    <section 
      ref={heroRef}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
      aria-label="Hero section"
    >
      <div className="container-custom text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 transition-all duration-1000 ${
            isHeroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Jackson E. Francis
          </h1>
          <p className={`text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 mb-3 sm:mb-4 transition-all duration-1000 delay-200 ${
            isHeroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Engineering the Future of Rehabilitation
          </p>
          <p className={`text-base sm:text-lg md:text-xl text-gray-400 mb-6 sm:mb-8 max-w-2xl mx-auto transition-all duration-1000 delay-300 ${
            isHeroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Bridging neural intent and mechanical output through innovative EMG-driven rehabilitation technology
          </p>
          <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center transition-all duration-1000 delay-500 ${
            isHeroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <Link 
              href="#resume" 
              className="btn-primary touch-target"
              aria-label="View Jackson's resume"
            >
              View Resume
            </Link>
            <Link 
              href="#contact" 
              className="btn-secondary touch-target"
              aria-label="Get in touch with Jackson"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
