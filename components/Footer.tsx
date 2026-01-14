import { Facebook, Instagram, Linkedin, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-screen bg-cadetblue text-white">
      <div className="max-w-7xl mx-auto px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img src="/assets/logo.png" alt="Sokón" className="h-12" />
            </div>
            <p className="text-white/90 text-sm leading-relaxed">
              We dedicated to crafting an experience where our
              <br />
              guests can escape the demands of daily life and
              <br />
              immerse themselves in opulence and unparalleled
              <br />
              hospitality.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Contact</h3>
            <div className="space-y-3 text-sm text-white/90">
              <p>01080065593</p>
              <p>Info@sokonresidence.com</p>
              <p>90 Hassan El Maamoun St, Ebny tower, in front of Al</p>
              <p>Ahly club -9th floor -Nasr City. Cairo</p>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Opening hours</h3>
            <div className="space-y-3 text-sm text-white/90">
              <p>Sunday - Thursday : 9AM to 6PM</p>
              <p>Friday - Saturday: Closed</p>
              <p>Closed during holidays</p>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Stay-up-to-date</h3>
            <div className="relative mb-6">
              <input
                type="email"
                placeholder="YOUR EMAIL ADDRESS"
                className="w-full bg-transparent border-b-2 border-white px-4 py-3 text-white placeholder-gray-900 focus:outline-none focus:border-white text-sm"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-white hover:text-white/70 transition-colors">
                <Send size={20} />
              </button>
            </div>
            <div className="flex gap-4">
              <a href="#" className="text-white hover:text-white/70 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-white hover:text-white/70 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-white hover:text-white/70 transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="#" className="text-white hover:text-white/70 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

        <div className="pt-8 text-center">
          <p className="text-white/70 text-sm">© 2026 All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
