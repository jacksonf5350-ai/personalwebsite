import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-slate-800 border-t border-slate-700">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">Synaptix</h3>
            <p className="text-gray-400 mb-4">
              Engineering the future of rehabilitation through innovative technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="#about" className="block text-gray-400 hover:text-purple-400 transition-colors">
                About
              </Link>
              <Link href="#resume" className="block text-gray-400 hover:text-purple-400 transition-colors">
                Resume
              </Link>
              <Link href="#projects" className="block text-gray-400 hover:text-purple-400 transition-colors">
                Projects
              </Link>
              <Link href="#synaptix" className="block text-gray-400 hover:text-purple-400 transition-colors">
                Synaptix
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <div className="space-y-2 text-gray-400">
              <p>jef222@miami.edu</p>
              <p>jacksonf5350@gmail.com</p>
              <p>404-353-2141</p>
              <p>Miami, FL</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Jackson E. Francis. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
