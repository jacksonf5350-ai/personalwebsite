'use client'

import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import SectionHeader from '@/components/SectionHeader'
import Footer from '@/components/Footer'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function Home() {
  const [aboutRef, isAboutVisible] = useScrollAnimation(0.2)
  const [projectsRef, isProjectsVisible] = useScrollAnimation(0.2)
  const [synaptixRef, isSynaptixVisible] = useScrollAnimation(0.2)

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
                After experiencing the challenges of physical therapy following an arm fracture, I became deeply interested in how we could augment the recovery process. This led me to explore EMG devices, signal acquisition, robotics, and the intricate procedures and protocols that govern rehabilitation—where every signal matters and every movement counts.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Today, I focus on Arduino-human interfacing and developing innovative solutions that close the loop between neural intent and mechanical output. My work bridges the gap between clinic-grade rehabilitation intelligence and portable, affordable hardware—making advanced recovery accessible to everyone.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                As a Biomedical Engineering student at the University of Miami, I'm driven by the belief that technology should enhance human potential, not replace it. Through Synaptix and my various projects, I'm engineering the future of rehabilitation—one signal at a time.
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
                    <p className="text-purple-400">Bachelor of Science in Biomedical Engineering</p>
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
              <div className="space-y-6">
                <div className="card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <div>
                      <h4 className="text-xl font-semibold text-white">Software Engineer Intern</h4>
                      <p className="text-purple-400">Tolka AI</p>
                    </div>
                    <p className="text-gray-400">2024 - Present</p>
                  </div>
                  <p className="text-gray-300">Developing AI-powered solutions for healthcare applications, focusing on signal processing and machine learning algorithms for medical devices.</p>
                </div>

                <div className="card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <div>
                      <h4 className="text-xl font-semibold text-white">Personal Trainer</h4>
                      <p className="text-purple-400">Independent</p>
                    </div>
                    <p className="text-gray-400">2022 - Present</p>
                  </div>
                  <p className="text-gray-300">Certified Personal Trainer helping clients achieve their fitness goals through evidence-based training methods and personalized programming.</p>
                </div>

                <div className="card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <div>
                      <h4 className="text-xl font-semibold text-white">STEM Instructor</h4>
                      <p className="text-purple-400">Various Organizations</p>
                    </div>
                    <p className="text-gray-400">2021 - Present</p>
                  </div>
                  <p className="text-gray-300">Teaching science, technology, engineering, and mathematics concepts to students of all ages, fostering interest in STEM fields.</p>
                </div>

                <div className="card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <div>
                      <h4 className="text-xl font-semibold text-white">Research Assistant</h4>
                      <p className="text-purple-400">Cordana Research Lab</p>
                    </div>
                    <p className="text-gray-400">2023 - 2024</p>
                  </div>
                  <p className="text-gray-300">Conducted research on orthopedic biomaterials and 3D printing applications in medical device development.</p>
                </div>

                <div className="card">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <div>
                      <h4 className="text-xl font-semibold text-white">First Mate</h4>
                      <p className="text-purple-400">Maritime Operations</p>
                    </div>
                    <p className="text-gray-400">2020 - 2022</p>
                  </div>
                  <p className="text-gray-300">Led maritime operations and crew management, developing leadership and problem-solving skills in high-pressure environments.</p>
                </div>
              </div>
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
        aria-label="Jackson's projects"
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
              <h3 className="text-xl font-semibold text-white mb-3">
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
              <h3 className="text-xl font-semibold text-white mb-3">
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
              <h3 className="text-xl font-semibold text-white mb-3">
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
              <h3 className="text-xl font-semibold text-white mb-3">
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
            subtitle="Closing the loop between neural intent and mechanical output"
          />
          
          {/* Problem Statement */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-6">The Problem</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">Current Rehabilitation Gap</h4>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    Traditional rehabilitation faces a critical gap between clinic-based robotic systems and home physical therapy. 
                    Clinic robots are expensive and infrequent, while home PT lacks consistency and proper dosing.
                  </p>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Limited access to advanced rehabilitation technology</li>
                    <li>• Inconsistent therapy protocols at home</li>
                    <li>• No real-time feedback on muscle activation</li>
                    <li>• One-size-fits-all approach to recovery</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">The Opportunity</h4>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    Surface EMG technology provides a direct window into neural intent. By processing these signals intelligently, 
                    we can create adaptive rehabilitation systems that respond to the patient's actual capabilities.
                  </p>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Real-time muscle signal monitoring</li>
                    <li>• Adaptive resistance based on actual strength</li>
                    <li>• Portable, affordable hardware</li>
                    <li>• Personalized recovery protocols</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* EMG Pipeline Diagram */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-8 text-center">EMG Signal Processing Pipeline</h3>
              <div className="flex flex-col items-center space-y-8">
                {/* SVG Diagram */}
                <div className="w-full max-w-4xl">
                  <svg viewBox="0 0 800 200" className="w-full h-auto">
                    {/* EMG Signal */}
                    <g>
                      <rect x="50" y="80" width="100" height="40" fill="#7c3aed" opacity="0.2" rx="5"/>
                      <text x="100" y="105" textAnchor="middle" className="text-sm fill-white font-medium">EMG Signal</text>
                      <text x="100" y="125" textAnchor="middle" className="text-xs fill-gray-400">Surface Electrodes</text>
                    </g>
                    
                    {/* Arrow 1 */}
                    <path d="M160 100 L200 100" stroke="#7c3aed" strokeWidth="3" markerEnd="url(#arrowhead)"/>
                    
                    {/* Band-pass Filter */}
                    <g>
                      <rect x="220" y="80" width="100" height="40" fill="#7c3aed" opacity="0.2" rx="5"/>
                      <text x="270" y="105" textAnchor="middle" className="text-sm fill-white font-medium">Band-pass</text>
                      <text x="270" y="125" textAnchor="middle" className="text-xs fill-gray-400">20-500 Hz</text>
                    </g>
                    
                    {/* Arrow 2 */}
                    <path d="M330 100 L370 100" stroke="#7c3aed" strokeWidth="3" markerEnd="url(#arrowhead)"/>
                    
                    {/* Rectification & Smoothing */}
                    <g>
                      <rect x="390" y="80" width="100" height="40" fill="#7c3aed" opacity="0.2" rx="5"/>
                      <text x="440" y="105" textAnchor="middle" className="text-sm fill-white font-medium">Rectify +</text>
                      <text x="440" y="125" textAnchor="middle" className="text-xs fill-gray-400">Smooth</text>
                    </g>
                    
                    {/* Arrow 3 */}
                    <path d="M500 100 L540 100" stroke="#7c3aed" strokeWidth="3" markerEnd="url(#arrowhead)"/>
                    
                    {/* Control Logic */}
                    <g>
                      <rect x="560" y="80" width="100" height="40" fill="#7c3aed" opacity="0.2" rx="5"/>
                      <text x="610" y="105" textAnchor="middle" className="text-sm fill-white font-medium">Control</text>
                      <text x="610" y="125" textAnchor="middle" className="text-xs fill-gray-400">Logic</text>
                    </g>
                    
                    {/* Arrow 4 */}
                    <path d="M670 100 L710 100" stroke="#7c3aed" strokeWidth="3" markerEnd="url(#arrowhead)"/>
                    
                    {/* Actuator */}
                    <g>
                      <rect x="730" y="80" width="100" height="40" fill="#7c3aed" opacity="0.2" rx="5"/>
                      <text x="780" y="105" textAnchor="middle" className="text-sm fill-white font-medium">Actuator</text>
                      <text x="780" y="125" textAnchor="middle" className="text-xs fill-gray-400">Motor Control</text>
                    </g>
                    
                    {/* Arrow markers */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#7c3aed"/>
                      </marker>
                    </defs>
                  </svg>
                </div>
                
                <div className="text-center">
                  <p className="text-gray-300 text-lg">
                    <span className="text-purple-400 font-semibold">Signal Flow:</span> EMG Detection → Filtering → Processing → Control Decision → Motor Response
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Approach & Science */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Mechanobiology */}
              <div className="card">
                <h3 className="text-xl font-bold text-white mb-4">Mechanobiology Foundation</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Appropriate cyclic loading promotes myogenesis, tendon/ligament remodeling, and supports Schwann cell activity 
                  surrounding peripheral nerves, which can aid axon sprouting and reinnervation when overuse/fatigue is avoided.
                </p>
                <div className="space-y-2 text-sm text-gray-400">
                  <p><strong>Key Principle:</strong> Controlled mechanical stress stimulates tissue regeneration</p>
                  <p><strong>Application:</strong> Adaptive resistance prevents overuse while maintaining therapeutic loading</p>
                </div>
              </div>

              {/* EMG as Intent */}
              <div className="card">
                <h3 className="text-xl font-bold text-white mb-4">EMG as Neural Intent</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Surface EMG (sEMG) measures compound motor unit potentials. After band-pass filtering and rectification + smoothing 
                  (e.g., moving average), the envelope correlates with voluntary effort.
                </p>
                <div className="space-y-2 text-sm text-gray-400">
                  <p><strong>Signal Processing:</strong> 20-500 Hz band-pass, full-wave rectification</p>
                  <p><strong>Envelope Detection:</strong> Moving average window for smooth control signals</p>
                </div>
              </div>
            </div>
          </div>

          {/* Control Logic */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-8">Adaptive Control Logic</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Assist Mode */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-3">Assist Mode</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    <strong>Trigger:</strong> Low EMG envelope (weak signals)<br/>
                    <strong>Action:</strong> Provides assistance to ensure successful ROM<br/>
                    <strong>Purpose:</strong> Prevents contractures and maintains joint nutrition
                  </p>
                </div>

                {/* Neutral Hold */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-3">Neutral Hold</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    <strong>Trigger:</strong> Rest periods between reps<br/>
                    <strong>Action:</strong> Maintains safe baseline position<br/>
                    <strong>Purpose:</strong> Mitigates fatigue and spasticity risk
                  </p>
                </div>

                {/* Resist Mode */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-3">Resist Mode</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    <strong>Trigger:</strong> Rising EMG envelope (increasing strength)<br/>
                    <strong>Action:</strong> Introduces controlled load<br/>
                    <strong>Purpose:</strong> Promotes hypertrophy and neuromuscular adaptation
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Safety Features */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-6">Safety & Signal Integrity</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">Signal Processing Safety</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li>• <strong>Artifact Rejection:</strong> Motion and noise filtering</li>
                    <li>• <strong>Baseline Drift Control:</strong> Automatic signal calibration</li>
                    <li>• <strong>Hysteresis:</strong> Prevents mode-chatter between states</li>
                    <li>• <strong>Windowed Peak Detection:</strong> Validates intentional effort</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">System Safety Interlocks</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li>• <strong>Time-out Protection:</strong> Automatic stop after set duration</li>
                    <li>• <strong>Force/Torque Limits:</strong> Maximum load caps</li>
                    <li>• <strong>Emergency Stop:</strong> Immediate system shutdown</li>
                    <li>• <strong>Range of Motion Limits:</strong> Prevents overextension</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Clinical Value Proposition */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-6">Clinical Value Proposition</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🏥</span>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">Clinic Integration</h4>
                  <p className="text-gray-300 text-sm">Bridges expensive clinic robots with home PT through portable, affordable hardware</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">Precision Therapy</h4>
                  <p className="text-gray-300 text-sm">Closed-loop, thresholded, progressive protocol aligned with standard of care</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📊</span>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">Data-Driven</h4>
                  <p className="text-gray-300 text-sm">Real-time EMG feedback enables objective progress tracking and protocol optimization</p>
                </div>
              </div>
            </div>
          </div>

          {/* Roadmap */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="card">
              <h3 className="text-2xl font-bold text-white mb-8">Development Roadmap</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Prototype Development (Q1 2024)</h4>
                    <p className="text-gray-300">Basic EMG signal processing and motor control system with safety interlocks</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Clinical Validation (Q2 2024)</h4>
                    <p className="text-gray-300">Pilot studies with physical therapists and patients to validate efficacy</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Regulatory Approval (Q3 2024)</h4>
                    <p className="text-gray-300">FDA submission and regulatory pathway for medical device classification</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Commercial Launch (Q4 2024)</h4>
                    <p className="text-gray-300">Market introduction with healthcare partnerships and distribution channels</p>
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
                Join us in engineering the future of rehabilitation. Whether you're a healthcare professional, 
                researcher, or investor, there's a place for you in the Synaptix mission.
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
            subtitle="Let's connect and discuss opportunities"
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