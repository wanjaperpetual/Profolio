export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Perpetual Wanja
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Junior Machine Learning Engineer passionate about leveraging technology 
                to develop impactful AI solutions that drive innovation.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Quick Links</h4>
              <ul className="space-y-2">
                {[
                  { href: '#about', label: 'About' },
                  { href: '#experience', label: 'Experience' },
                  { href: '#education', label: 'Education' },
                  { href: '#skills', label: 'Skills' },
                  { href: '#projects', label: 'Projects' },
                  { href: '#contact', label: 'Contact' }
                ].map((link) => (
                  <li key={link.href}>
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Get in Touch</h4>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center gap-3">
                  <span>📧</span>
                  <a 
                    href="mailto:wanjaperpetual916@gmail.com"
                    className="hover:text-purple-400 transition-colors duration-300"
                  >
                    wanjaperpetual916@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span>📱</span>
                  <a 
                    href="tel:+254716199985"
                    className="hover:text-purple-400 transition-colors duration-300"
                  >
                    0716199985
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span>📍</span>
                  <span>Nairobi, Kenya</span>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">
                © {currentYear} Perpetual Wanja. All rights reserved.
              </p>
              
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span>Built with</span>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-gray-800 rounded text-xs">Next.js</span>
                  <span className="px-2 py-1 bg-gray-800 rounded text-xs">Tailwind CSS</span>
                  <span className="px-2 py-1 bg-gray-800 rounded text-xs">❤️</span>
                </div>
              </div>
            </div>
          </div>

          {/* Back to top button */}
          <div className="text-center mt-8">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors duration-300"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>Back to top</span>
              <span className="text-lg">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
