import { FaLinkedin, FaInstagram, FaTwitter, FaSatelliteDish } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-primary border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <FaSatelliteDish className="w-8 h-8 text-secondary" />
              <h3 className="text-2xl font-heading font-bold text-white">Beamline</h3>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Leading satellite bandwidth and managed broadcast services provider for the MENA region. 
              Connecting TV channels to audiences across the Middle East and North Africa.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/beamline"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark rounded-full flex items-center justify-center text-secondary hover:bg-secondary hover:text-dark transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/beamline"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark rounded-full flex items-center justify-center text-secondary hover:bg-secondary hover:text-dark transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com/beamline"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark rounded-full flex items-center justify-center text-secondary hover:bg-secondary hover:text-dark transition-colors"
                aria-label="Twitter"
              >
                <FaTwitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#services" className="hover:text-secondary transition-colors">Satellite Bandwidth</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Cloud Playout</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Uplink Services</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Encoding & QC</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Licensing Support</a></li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#contact" className="hover:text-secondary transition-colors">24/7 Technical Support</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Compliance</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/20 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm text-center md:text-left">
              <p>&copy; 2024 Beamline Technologies. All rights reserved.</p>
              <p className="mt-1">Licensed by UAE Telecommunications and Digital Government Regulatory Authority</p>
            </div>
            <div className="text-gray-400 text-sm text-center md:text-right">
              <p>Proudly serving the MENA broadcast industry</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
