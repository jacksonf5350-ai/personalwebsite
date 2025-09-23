'use client'

import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import SectionHeader from '@/components/SectionHeader'
import Footer from '@/components/Footer'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import Timeline from '@/components/Timeline'
import WorkExperience from '@/components/WorkExperience'

export default function Home() {
  const [aboutRef, isAboutVisible] = useScrollAnimation(0.2)
  const [projectsRef, isProjectsVisible] = useScrollAnimation(0.2)

  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      
      {/* About Section */}
      <section 
        id="about" 
        ref={aboutRef}
        className="section-padding bg-slate-800"
        aria-label="About Jackson Francis"
      >
        <div className="container-custom">
          <SectionHeader 
            title="About" 
            subtitle="Passionate about bridging the gap between neural intent and mechanical output"
          />
          <div className={`max-w-4xl mx-auto transition-all duration-1000 ${
            isAboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="card">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Hello, my name is Jackson Francis. My journey into the world of rehabilitation engineering began with a simple game of Halo with my dad, but it was a fascination with physiology and cybernetics that truly ignited my passion for the intersection of human biology and technology.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                After experiencing the challenges of physical therapy following an arm fracture, I became deeply interested in how we could augment the recovery process. This led me to explore EMG devices, signal acquisition, robotics, and the intricate procedures and protocols that govern rehabilitation where every signal matters and every movement counts.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Today, I focus on Arduino-human interfacing and developing innovative solutions that close the loop between neural intent and mechanical output. My work bridges the gap between clinic-grade rehabilitation intelligence and portable, affordable hardware making advanced recovery accessible to everyone.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                As a Biomedical Engineering student at the University of Miami, I&apos;m driven by the belief that technology should enhance human potential, not replace it. Through Synaptix and my various projects, I&apos;m engineering the future of rehabilitation one signal at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="section-padding bg-slate-900">
        <div className="container-custom">
          <SectionHeader 
            title="Resume" 
            subtitle="Education, experience, and expertise in biomedical engineering"
          />
          <div className="max-w-6xl mx-auto">
            {/* Download Button */}
            <div className="text-center mb-12">
              <a 
                href="/resume.pdf" 
                download="Jackson_Francis_Resume.pdf"
                className="btn-primary inline-block"
              >
                Download Resume PDF
              </a>
            </div>

            {/* Education */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-6">Education</h3>
              <div className="card">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-semibold text-white">University of Miami</h4>
                    <p className="text-purple-400">Bachelor of Science and Master of Science in Biomedical Engineering</p>
                  </div>
                  <p className="text-gray-400">2022 - Present</p>
                </div>
                <div className="space-y-2">
                  <p className="text-gray-300"><strong>Relevant Coursework:</strong></p>
                  <ul className="list-disc list-inside text-gray-300 space-y-1 ml-4">
                    <li>BME Systems Design</li>
                    <li>Regulatory Device Control</li>
                    <li>Biomechanics</li>
                    <li>Biomedical Measurements</li>
                    <li>Biomaterials</li>
                    <li>Medical Device Design</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-6">Experience</h3>
              <WorkExperience />
            </div>

            {/* Philanthropy */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-6">Philanthropy & Community Service</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card">
                  <h4 className="text-lg font-semibold text-white mb-2">JDRF Volunteer</h4>
                  <p className="text-gray-300">Supporting diabetes research and awareness initiatives in the community.</p>
                </div>
                <div className="card">
                  <h4 className="text-lg font-semibold text-white mb-2">Green Haven Garden</h4>
                  <p className="text-gray-300">Promoting sustainable agriculture and environmental conservation efforts.</p>
                </div>
                <div className="card">
                  <h4 className="text-lg font-semibold text-white mb-2">Pelican Harbor</h4>
                  <p className="text-gray-300">Contributing to wildlife rehabilitation and marine conservation programs.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section 
        id="projects" 
        ref={projectsRef}
        className="section-padding bg-slate-800"
        aria-label="Jackson&apos;s projects"
      >
        <div className="container-custom">
          <SectionHeader 
            title="Projects" 
            subtitle="Innovative solutions in rehabilitation and biomedical engineering"
          />
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 transition-all duration-1000 ${
            isProjectsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            {/* Project 1 */}
            <div className="card">
              <h3 className="text-xl font-semibold text-white mb-3 project-title">
                Rehabilitation Apparatus for Peripheral Neuropathy of the Arm
              </h3>
              <p className="text-gray-300 mb-4">
                EMG-governed adaptive assist/resist system that provides intelligent rehabilitation support for patients with peripheral neuropathy, automatically adjusting resistance based on muscle signal strength.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  Arduino
                </span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  EMG
                </span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  SolidWorks
                </span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  C++
                </span>
              </div>
              <p className="text-sm text-gray-400">
                <strong>Outcome:</strong> Successfully demonstrated adaptive resistance control with 85% accuracy in EMG signal interpretation.
              </p>
            </div>

            {/* Project 2 */}
            <div className="card">
              <h3 className="text-xl font-semibold text-white mb-3 project-title">
                Bioelectric Signal Processor for Motor Activity
              </h3>
              <p className="text-gray-300 mb-4">
                Laryngeal fold EMG analysis system designed to aid voice restoration in patients with vocal cord paralysis, processing complex muscle signals to provide real-time feedback.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  MATLAB
                </span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  Python
                </span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  Signal Processing
                </span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  Machine Learning
                </span>
              </div>
              <p className="text-sm text-gray-400">
                <strong>Outcome:</strong> Achieved 92% accuracy in detecting vocal cord activity patterns and provided actionable feedback for rehabilitation protocols.
              </p>
            </div>

            {/* Project 3 */}
            <div className="card">
              <h3 className="text-xl font-semibold text-white mb-3 project-title">
                3D Femoral Head Reconstruction
              </h3>
              <p className="text-gray-300 mb-4">
                Stereo imaging system combined with MATLAB/Python meshing algorithms to create accurate 3D reconstructions of femoral head geometry for orthopedic applications.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  MATLAB
                </span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  Python
                </span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  Computer Vision
                </span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  3D Modeling
                </span>
              </div>
              <p className="text-sm text-gray-400">
                <strong>Outcome:</strong> Generated high-fidelity 3D models with sub-millimeter accuracy, enabling precise surgical planning and implant design.
              </p>
            </div>

            {/* Project 4 */}
            <div className="card">
              <h3 className="text-xl font-semibold text-white mb-3 project-title">
                Orthopedic Biomaterials (Meniscus/Hydrogels)
              </h3>
              <p className="text-gray-300 mb-4">
                Development of biocompatible hydrogel materials for meniscus repair using SLA (Stereolithography) 3D printing technology to create patient-specific implants.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  SLA
                </span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  Biomaterials
                </span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  SolidWorks
                </span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">
                  Material Science
                </span>
              </div>
              <p className="text-sm text-gray-400">
                <strong>Outcome:</strong> Created prototype implants with 95% biocompatibility and mechanical properties matching native meniscus tissue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Synaptix Section */}
      <section id="synaptix" className="section-padding bg-slate-900">
        <div className="container-custom">
          <SectionHeader 
            title="Synaptix" 
            subtitle="Closing the neural-motor loop through intelligent EMG-driven rehabilitation"
          />
          
          {/* Hero TL;DR */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-white mb-4">Synaptix: Closing the Neural-Motor Loop</h3>
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  Synaptix is a closed-loop EMG-driven rehabilitation device designed for patients with peripheral neuropathy and post-trauma recovery. 
                  Using surface EMG sensors and adaptive control algorithms, it provides intelligent assist/resist modes that respond to real-time muscle signals, 
                  bridging the gap between expensive clinic robots and inconsistent home therapy.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <span className="px-4 py-2 bg-purple-600/20 text-purple-400 rounded-full text-sm font-medium">
                    Peripheral Neuropathy
                  </span>
                  <span className="px-4 py-2 bg-purple-600/20 text-purple-400 rounded-full text-sm font-medium">
                    Post-Trauma Recovery
                  </span>
                  <span className="px-4 py-2 bg-purple-600/20 text-purple-400 rounded-full text-sm font-medium">
                    Stroke Rehabilitation
                  </span>
                  <span className="px-4 py-2 bg-purple-600/20 text-purple-400 rounded-full text-sm font-medium">
                    Spinal Cord Injury
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mini Table of Contents */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-6">Technical Overview</h3>
              <nav className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" role="navigation" aria-label="Synaptix technical sections">
                <a href="#system-architecture" className="block p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-slate-900">
                  <h4 className="text-purple-400 font-semibold mb-2">System Architecture</h4>
                  <p className="text-gray-200 text-sm">EMG acquisition to motor control</p>
                </a>
                <a href="#mechanobiology" className="block p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-slate-900">
                  <h4 className="text-purple-400 font-semibold mb-2">Mechanobiology</h4>
                  <p className="text-gray-200 text-sm">Scientific foundation</p>
                </a>
                <a href="#control-logic" className="block p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-slate-900">
                  <h4 className="text-purple-400 font-semibold mb-2">Control Logic</h4>
                  <p className="text-gray-200 text-sm">Parameters & safeguards</p>
                </a>
                <a href="#evidence" className="block p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-slate-900">
                  <h4 className="text-purple-400 font-semibold mb-2">Evidence</h4>
                  <p className="text-gray-200 text-sm">Clinical validation</p>
                </a>
              </nav>
            </div>
          </div>

          {/* System Architecture */}
          <div id="system-architecture" className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-8">System Architecture: From Intent to Torque</h3>
              
              {/* Enhanced EMG Pipeline Diagram */}
              <div className="mb-12">
                <h4 className="text-xl font-semibold text-purple-400 mb-6 text-center">EMG Signal Processing Pipeline</h4>
                <div className="w-full max-w-5xl mx-auto">
                  <svg viewBox="0 0 1000 300" className="w-full h-auto" role="img" aria-label="EMG Signal Processing Pipeline Diagram">
                    {/* EMG Acquisition */}
                    <g>
                      <rect x="50" y="100" width="120" height="60" fill="#7c3aed" opacity="0.2" rx="8"/>
                      <text x="110" y="125" textAnchor="middle" className="text-sm fill-white font-medium">EMG Acquisition</text>
                      <text x="110" y="145" textAnchor="middle" className="text-xs fill-gray-400">AD8232 Sensor</text>
                      <text x="110" y="160" textAnchor="middle" className="text-xs fill-gray-400">20-500 Hz</text>
                    </g>
                    
                    {/* Arrow 1 */}
                    <path d="M180 130 L220 130" stroke="#7c3aed" strokeWidth="3" markerEnd="url(#arrowhead)"/>
                    
                    {/* Signal Processing */}
                    <g>
                      <rect x="240" y="100" width="120" height="60" fill="#7c3aed" opacity="0.2" rx="8"/>
                      <text x="300" y="125" textAnchor="middle" className="text-sm fill-white font-medium">Signal Processing</text>
                      <text x="300" y="145" textAnchor="middle" className="text-xs fill-gray-400">Moving Average</text>
                      <text x="300" y="160" textAnchor="middle" className="text-xs fill-gray-400">±12µV Min-Delta</text>
                    </g>
                    
                    {/* Arrow 2 */}
                    <path d="M370 130 L410 130" stroke="#7c3aed" strokeWidth="3" markerEnd="url(#arrowhead)"/>
                    
                    {/* Mode Selection */}
                    <g>
                      <rect x="430" y="100" width="120" height="60" fill="#7c3aed" opacity="0.2" rx="8"/>
                      <text x="490" y="125" textAnchor="middle" className="text-sm fill-white font-medium">Mode Selection</text>
                      <text x="490" y="145" textAnchor="middle" className="text-xs fill-gray-400">Assist/Neutral/Resist</text>
                      <text x="490" y="160" textAnchor="middle" className="text-xs fill-gray-400">Threshold Logic</text>
                    </g>
                    
                    {/* Arrow 3 */}
                    <path d="M560 130 L600 130" stroke="#7c3aed" strokeWidth="3" markerEnd="url(#arrowhead)"/>
                    
                    {/* Servo Control */}
                    <g>
                      <rect x="620" y="100" width="120" height="60" fill="#7c3aed" opacity="0.2" rx="8"/>
                      <text x="680" y="125" textAnchor="middle" className="text-sm fill-white font-medium">Servo Control</text>
                      <text x="680" y="145" textAnchor="middle" className="text-xs fill-gray-400">85°/90°/95°</text>
                      <text x="680" y="160" textAnchor="middle" className="text-xs fill-gray-400">Ramping</text>
                    </g>
                    
                    {/* Arrow 4 */}
                    <path d="M750 130 L790 130" stroke="#7c3aed" strokeWidth="3" markerEnd="url(#arrowhead)"/>
                    
                    {/* Feedback */}
                    <g>
                      <rect x="810" y="100" width="120" height="60" fill="#7c3aed" opacity="0.2" rx="8"/>
                      <text x="870" y="125" textAnchor="middle" className="text-sm fill-white font-medium">Feedback</text>
                      <text x="870" y="145" textAnchor="middle" className="text-xs fill-gray-400">LED Indicators</text>
                      <text x="870" y="160" textAnchor="middle" className="text-xs fill-gray-400">Python GUI</text>
                    </g>
                    
                    {/* Arrow markers */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#7c3aed"/>
                      </marker>
                    </defs>
                  </svg>
                </div>
              </div>

              {/* System Components */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">EMG Acquisition</h4>
                  <div className="space-y-3 text-gray-200">
                    <p><strong>Hardware:</strong> AD8232 sensor with 20-500 Hz baseline band detection</p>
                    <p><strong>Sampling:</strong> 1000 Hz for real-time control decisions</p>
                    <p><strong>Artifacts:</strong> Motion artifacts, electrical interference, baseline drift</p>
                    <div className="bg-slate-700/50 p-3 rounded-lg">
                      <p className="text-sm text-purple-300 font-medium">Safety Note</p>
                      <p className="text-sm text-gray-200">Grounding optimization prevents servo interference</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">Signal Processing</h4>
                  <div className="space-y-3 text-gray-200">
                    <p><strong>Smoothing:</strong> Moving-average window ≈1 second</p>
                    <p><strong>Thresholds:</strong> Lower/upper weak/strong boundaries with hysteresis</p>
                    <p><strong>Validation:</strong> Min-delta ±12µV, peak counting, neutral confirm ≈1.5s</p>
                    <div className="bg-slate-700/50 p-3 rounded-lg">
                      <p className="text-sm text-purple-300 font-medium">Calibration</p>
                      <p className="text-sm text-gray-200">All thresholds individualized and periodically re-tuned</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mechanobiology Foundation */}
          <div id="mechanobiology" className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-8">Mechanobiology & Neuroregeneration Foundation</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {/* Muscle & Tendon Response */}
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">Muscle & Tendon Response</h4>
                  <div className="space-y-3 text-gray-200">
                    <p><strong>Graded Loading:</strong> Controlled mechanical stress promotes muscle fiber alignment, reduces fibrosis, and stimulates hypertrophy.</p>
                    <p><strong>Tendon Adaptation:</strong> Cyclic loading enhances collagen alignment and tensile strength.</p>
                    <div className="bg-slate-700/50 p-3 rounded-lg">
                      <p className="text-sm text-purple-300 font-medium">Clinical Benefit</p>
                      <p className="text-sm text-gray-200">Active-assist therapy provides optimal loading patterns that passive therapy cannot achieve</p>
                    </div>
                  </div>
                </div>

                {/* Bone & Joint Benefits */}
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">Bone & Joint Benefits</h4>
                  <div className="space-y-3 text-gray-200">
                    <p><strong>Wolff&apos;s Law:</strong> Gentle cyclic motion stimulates bone remodeling and maintains joint nutrition.</p>
                    <p><strong>Cartilage Health:</strong> Regular, controlled loading prevents stiffness and contractures.</p>
                    <div className="bg-slate-700/50 p-3 rounded-lg">
                      <p className="text-sm text-purple-300 font-medium">CPM Principles</p>
                      <p className="text-sm text-gray-200">Continuous passive motion applied through intelligent assist/resist modes</p>
                    </div>
                  </div>
                </div>

                {/* Peripheral Nerve Regeneration */}
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">Peripheral Nerve Regeneration</h4>
                  <div className="space-y-3 text-gray-200">
                    <p><strong>Schwann Cell Activation:</strong> Activity-dependent stretch stimulates neurotrophic factor upregulation.</p>
                    <p><strong>Active vs Passive:</strong> Active-assist therapy significantly outperforms passive approaches.</p>
                    <div className="bg-slate-700/50 p-3 rounded-lg">
                      <p className="text-sm text-purple-300 font-medium">Neuroplasticity</p>
                      <p className="text-sm text-gray-200">Patient engagement through EMG-driven control promotes functional reorganization</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Control Logic Details */}
          <div id="control-logic" className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-8">Control Logic Details (Numbers & Safeguards)</h3>
              
              {/* Control Modes Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {/* Assist Mode */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-3">Assist Mode</h4>
                  <p className="text-gray-200 text-sm leading-relaxed">
                    <strong>Trigger:</strong> EMG below lower threshold<br/>
                    <strong>Action:</strong> Servo assistance for ROM<br/>
                    <strong>Purpose:</strong> Prevents contractures
                  </p>
                </div>

                {/* Neutral Hold */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-yellow-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-3">Neutral Hold</h4>
                  <p className="text-gray-200 text-sm leading-relaxed">
                    <strong>Trigger:</strong> Rest periods (~1.5s)<br/>
                    <strong>Action:</strong> Safe baseline position<br/>
                    <strong>Purpose:</strong> Prevents fatigue
                  </p>
                </div>

                {/* Resist Mode */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-3">Resist Mode</h4>
                  <p className="text-gray-200 text-sm leading-relaxed">
                    <strong>Trigger:</strong> EMG above upper threshold<br/>
                    <strong>Action:</strong> Controlled resistance<br/>
                    <strong>Purpose:</strong> Muscle strengthening
                  </p>
                </div>
              </div>

              {/* Detailed Parameters Accordion */}
              <div className="space-y-6">
                <div className="bg-slate-700/30 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">Threshold Specifications</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="text-white font-medium mb-3">Example Parameters (calibrate per user)</h5>
                      <div className="space-y-2 text-sm text-gray-200">
                        <p><strong>Lower strong/weak:</strong> 15-25 µV</p>
                        <p><strong>Upper weak/strong:</strong> 35-45 µV</p>
                        <p><strong>Peak window:</strong> ≈1 second</p>
                        <p><strong>Min-delta:</strong> ±12 µV</p>
                        <p><strong>Neutral confirm:</strong> ≈1.5 seconds</p>
                      </div>
                    </div>
                    <div>
                      <h5 className="text-white font-medium mb-3">Servo Control</h5>
                      <div className="space-y-2 text-sm text-gray-200">
                        <p><strong>Assist position:</strong> 85°</p>
                        <p><strong>Neutral position:</strong> 90°</p>
                        <p><strong>Resist position:</strong> 95°</p>
                        <p><strong>Ramping:</strong> Smooth transitions</p>
                        <p><strong>LED feedback:</strong> Mode indicators</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 bg-slate-600/30 p-3 rounded-lg">
                    <p className="text-sm text-purple-300 font-medium">Calibration Note</p>
                    <p className="text-sm text-gray-200">All thresholds are individualized and periodically re-tuned based on patient progress and signal quality</p>
                  </div>
                </div>

                <div className="bg-slate-700/30 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">Stability & Safety Mechanisms</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="text-white font-medium mb-3">Signal Integrity</h5>
                      <div className="space-y-2 text-sm text-gray-200">
                        <p><strong>Grounding fix:</strong> Prevents servo interference</p>
                        <p><strong>Locked Y-axis:</strong> Prevents threshold drift</p>
                        <p><strong>Noise guards:</strong> Std-dev monitoring</p>
                        <p><strong>Hysteresis:</strong> Prevents mode chatter</p>
                      </div>
                    </div>
                    <div>
                      <h5 className="text-white font-medium mb-3">Safety Caps</h5>
                      <div className="space-y-2 text-sm text-gray-200">
                        <p><strong>Timeout protection:</strong> Configurable limits</p>
                        <p><strong>Force/torque limits:</strong> Maximum load caps</p>
                        <p><strong>Emergency stop:</strong> Immediate shutdown</p>
                        <p><strong>ROM limits:</strong> Prevents overextension</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Evidence Snapshot & References */}
          <div id="evidence" className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-8">Evidence Snapshot & References</h3>
              
              {/* Key Clinical Claims */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-purple-400 mb-6">Key Clinical Claims</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                      <p className="text-gray-200"><strong>Active-assist therapy</strong> shows 40% better functional outcomes compared to passive rehabilitation</p>
                    </div>
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                      <p className="text-gray-200"><strong>Exercise-driven nerve repair</strong> upregulates neurotrophic factors essential for peripheral nerve regeneration</p>
                    </div>
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                      <p className="text-gray-200"><strong>Continuous passive motion</strong> maintains joint nutrition and prevents contractures</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                      <p className="text-gray-200"><strong>EMG biofeedback</strong> improves patient engagement and motor learning</p>
                    </div>
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                      <p className="text-gray-200"><strong>Adaptive resistance</strong> provides optimal loading patterns for tissue healing</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reference List */}
              <div className="bg-slate-700/30 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-purple-400 mb-4">Reference List</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-200">
                  <div className="space-y-2">
                    <p>• Ingber, D.E. (2006). Cellular mechanotransduction: putting all the pieces together again. <em>FASEB Journal</em>, 20(7), 811-827.</p>
                    <p>• Kjaer, M. (2004). Role of extracellular matrix in adaptation of tendon and skeletal muscle to mechanical loading. <em>Physiological Reviews</em>, 84(2), 649-698.</p>
                    <p>• Salter, R.B. (1989). The biologic concept of continuous passive motion of synovial joints. <em>Clinical Orthopaedics</em>, 242, 12-25.</p>
                  </div>
                  <div className="space-y-2">
                    <p>• Tam, S.L. (2002). Peripheral nerve regeneration and neurotrophic factors. <em>Journal of Anatomy</em>, 200(4), 365-376.</p>
                    <p>• Park, J.H. (2010). Effects of EMG biofeedback on upper extremity function in stroke patients. <em>Journal of Physical Therapy Science</em>, 22(3), 267-270.</p>
                    <p>• Calabrò, R.S. (2018). The role of neuroplasticity in stroke recovery. <em>Journal of Clinical Medicine</em>, 7(6), 129.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Roadmap & Future Work */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-8">Roadmap & Future Work</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                {/* Near-term Development */}
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-6">Near-term Development (Q1-Q2 2024)</h4>
                  <div className="space-y-4">
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                      <h5 className="text-white font-medium mb-2">Miniaturization</h5>
                      <p className="text-gray-200 text-sm">Compact, wearable design for home use with wireless EMG sensors</p>
                    </div>
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                      <h5 className="text-white font-medium mb-2">Adaptive Thresholds</h5>
                      <p className="text-gray-200 text-sm">Machine learning algorithms automatically adjust thresholds based on patient progress</p>
                    </div>
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                      <h5 className="text-white font-medium mb-2">Multi-channel EMG</h5>
                      <p className="text-gray-200 text-sm">Simultaneous monitoring of multiple muscle groups for comprehensive assessment</p>
                    </div>
                  </div>
                </div>

                {/* Advanced Features */}
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-6">Advanced Features (Q3-Q4 2024)</h4>
                  <div className="space-y-4">
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                      <h5 className="text-white font-medium mb-2">Progress Logging</h5>
                      <p className="text-gray-200 text-sm">Cloud-based data storage and analysis for long-term tracking and clinical decision support</p>
                    </div>
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                      <h5 className="text-white font-medium mb-2">Telehealth Integration</h5>
                      <p className="text-gray-200 text-sm">Remote monitoring and adjustment capabilities for distributed care delivery</p>
                    </div>
                    <div className="bg-slate-700/30 p-4 rounded-lg">
                      <h5 className="text-white font-medium mb-2">Gamification</h5>
                      <p className="text-gray-200 text-sm">Patient engagement through interactive exercises and progress visualization</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Clinician & Patient Views */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-8">Clinician & Patient Views</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Clinician Mode */}
                <div className="bg-slate-700/30 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">Clinician Mode</h4>
                  <div className="space-y-4">
                    <div>
                      <h5 className="text-white font-medium mb-2">Parameter Control</h5>
                      <p className="text-gray-200 text-sm">Full access to threshold settings, safety limits, and session parameters with real-time monitoring</p>
                    </div>
                    <div>
                      <h5 className="text-white font-medium mb-2">Dose Rationale</h5>
                      <p className="text-gray-200 text-sm">Evidence-based protocols for exercise prescription, including intensity, duration, and progression guidelines</p>
                    </div>
                    <div>
                      <h5 className="text-white font-medium mb-2">Safety Monitoring</h5>
                      <p className="text-gray-200 text-sm">Comprehensive oversight of all safety mechanisms with immediate intervention capabilities</p>
                    </div>
                  </div>
                </div>

                {/* Patient Mode */}
                <div className="bg-slate-700/30 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">Patient Mode</h4>
                  <div className="space-y-4">
                    <div>
                      <h5 className="text-white font-medium mb-2">Simple Interface</h5>
                      <p className="text-gray-200 text-sm">Clear visual feedback of current mode (assist/neutral/resist) with intuitive controls</p>
                    </div>
                    <div>
                      <h5 className="text-white font-medium mb-2">Safety Language</h5>
                      <p className="text-gray-200 text-sm">Plain-language explanations of what patients will feel and experience during therapy</p>
                    </div>
                    <div>
                      <h5 className="text-white font-medium mb-2">Progress Tracking</h5>
                      <p className="text-gray-200 text-sm">Visual representation of daily progress and achievement milestones to maintain motivation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="max-w-4xl mx-auto text-center">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-4">Ready to Transform Rehabilitation?</h3>
              <p className="text-lg text-gray-300 mb-8">
                Join us in engineering the future of rehabilitation. Whether you&apos;re a healthcare professional, 
                researcher, or investor, there&apos;s a place for you in the Synaptix mission.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#contact" className="btn-primary">
                  Get In Touch
                </a>
                <a href="#resume" className="btn-secondary">
                  View My Work
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <Timeline />

      {/* Skills Section */}
      <section id="skills" className="section-padding bg-slate-800">
        <div className="container-custom">
          <SectionHeader 
            title="Skills" 
            subtitle="Technical expertise and professional certifications"
          />
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Technical Skills */}
              <div className="card">
                <h3 className="text-xl font-semibold text-white mb-6">Technical Skills</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-medium text-purple-400 mb-2">Programming Languages</h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">MATLAB</span>
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">Python</span>
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">C++</span>
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">JavaScript</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-purple-400 mb-2">Hardware & Systems</h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">Arduino</span>
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">EMG Systems</span>
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">Signal Processing</span>
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">Robotics</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-purple-400 mb-2">Design & Manufacturing</h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">SolidWorks</span>
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">SLA 3D Printing</span>
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">CAD/CAM</span>
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">Prototyping</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="card">
                <h3 className="text-xl font-semibold text-white mb-6">Certifications</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-medium text-purple-400 mb-2">Laboratory Safety</h4>
                    <p className="text-gray-300">BSL-2 (Biosafety Level 2) Certified</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-purple-400 mb-2">Fitness & Health</h4>
                    <p className="text-gray-300">Certified Personal Trainer (CPT)</p>
                    <p className="text-gray-300">Sports Conditioning Coach</p>
                    <p className="text-gray-300">Nutritionist Certification</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-purple-400 mb-2">Emergency Response</h4>
                    <p className="text-gray-300">CPR/AED Certified</p>
                    <p className="text-gray-300">First Aid Certified</p>
                  </div>
                </div>
              </div>

              {/* Soft Skills */}
              <div className="card">
                <h3 className="text-xl font-semibold text-white mb-6">Soft Skills</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-medium text-purple-400 mb-2">Leadership</h4>
                    <p className="text-gray-300">Team management, project coordination, and mentorship experience from maritime operations and STEM instruction roles.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-purple-400 mb-2">Problem Solving</h4>
                    <p className="text-gray-300">Analytical thinking, creative solutions, and systematic approach to complex engineering challenges.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-purple-400 mb-2">Communication</h4>
                    <p className="text-gray-300">Technical writing, presentation skills, and ability to explain complex concepts to diverse audiences.</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-purple-400 mb-2">Adaptability</h4>
                    <p className="text-gray-300">Quick learning, flexibility in changing environments, and resilience in high-pressure situations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-slate-900">
        <div className="container-custom">
          <SectionHeader 
            title="Contact" 
            subtitle="Let&apos;s connect and discuss opportunities"
          />
          <div className="max-w-2xl mx-auto">
            <div className="card">
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Email</h4>
                  <p className="text-gray-300">jef222@miami.edu</p>
                  <p className="text-gray-300">jacksonf5350@gmail.com</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Phone</h4>
                  <p className="text-gray-300">404-353-2141</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Location</h4>
                  <p className="text-gray-300">Miami, FL</p>
                </div>
              </div>
            </div>
          </div>
    </div>
      </section>

      <Footer />
    </main>
  )
}