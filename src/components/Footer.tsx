import { Phone, Mail, MessageCircle, Instagram } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <img
              src="/mdlogo.jpg"
              alt="MD Finance Solutions"
              className="h-16 w-auto mb-6"
            />
            <p className="text-blue-100 mb-6 leading-relaxed max-w-md">
              Your trusted partner for all financial needs. We help individuals and businesses achieve their financial goals with reliable loan solutions and expert guidance.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://wa.me/919060409020"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white p-3 rounded-lg hover:bg-green-600 transition-colors"
              >
                <MessageCircle size={24} />
              </a>
              <a
                href="https://www.instagram.com/mdfinance50"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-pink-600 text-white p-3 rounded-lg hover:bg-pink-700 transition-colors"
              >
                <Instagram size={24} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-amber-400">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-blue-100 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-blue-100 hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-blue-100 hover:text-white transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-blue-100 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 text-amber-400">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-amber-400" />
                <a href="tel:+919060409020" className="text-blue-100 hover:text-white transition-colors">
                  +91 9060409020
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-amber-400" />
                <a href="mailto:info@mdfinance.com" className="text-blue-100 hover:text-white transition-colors">
                  info@mdfinance.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-blue-100">
            &copy; {new Date().getFullYear()} MD Finance Solutions. All rights reserved.
          </p>
        </div>
      </div>

      <a
        href="https://wa.me/919060409020"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transform hover:scale-110 transition-all duration-200 z-40"
      >
        <MessageCircle size={28} />
      </a>
    </footer>
  );
}
