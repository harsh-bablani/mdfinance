import { Instagram as InstagramIcon, ExternalLink } from 'lucide-react';

export default function Instagram() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Follow Us on <span className="text-blue-900">Instagram</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Stay updated with our latest financial tips, loan offers, and success stories
          </p>
          <a
            href="https://www.instagram.com/mdfinance50"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
          >
            <InstagramIcon size={24} />
            <span>@mdfinance50</span>
            <ExternalLink size={18} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="aspect-square bg-gradient-to-br from-blue-100 to-amber-100 rounded-xl overflow-hidden group cursor-pointer">
            <div className="w-full h-full flex items-center justify-center group-hover:bg-blue-900/10 transition-colors">
              <InstagramIcon className="text-blue-900 opacity-50" size={48} />
            </div>
          </div>
          <div className="aspect-square bg-gradient-to-br from-amber-100 to-blue-100 rounded-xl overflow-hidden group cursor-pointer">
            <div className="w-full h-full flex items-center justify-center group-hover:bg-blue-900/10 transition-colors">
              <InstagramIcon className="text-blue-900 opacity-50" size={48} />
            </div>
          </div>
          <div className="aspect-square bg-gradient-to-br from-blue-100 to-amber-100 rounded-xl overflow-hidden group cursor-pointer">
            <div className="w-full h-full flex items-center justify-center group-hover:bg-blue-900/10 transition-colors">
              <InstagramIcon className="text-blue-900 opacity-50" size={48} />
            </div>
          </div>
          <div className="aspect-square bg-gradient-to-br from-amber-100 to-blue-100 rounded-xl overflow-hidden group cursor-pointer">
            <div className="w-full h-full flex items-center justify-center group-hover:bg-blue-900/10 transition-colors">
              <InstagramIcon className="text-blue-900 opacity-50" size={48} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
