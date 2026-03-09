import { Home, Car, Gem, TrendingUp, Building2 } from 'lucide-react';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: <Home size={32} />,
    title: 'Home Loan',
    description: 'Helping you achieve your dream home with flexible and affordable home loan options.',
  },
  {
    icon: <Car size={32} />,
    title: 'Car Finance',
    description: 'Quick and easy financing solutions for new and used vehicles.',
  },
  {
    icon: <Gem size={32} />,
    title: 'Gold Loan',
    description: 'Instant funds against your gold with minimal documentation.',
  },
  {
    icon: <TrendingUp size={32} />,
    title: 'Business Funding',
    description: 'Financial support to help your business grow and expand.',
  },
  {
    icon: <Building2 size={32} />,
    title: 'Mortgage Loans',
    description: 'Secure loans against property with competitive interest rates.',
  },
];

export default function Services() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-blue-900">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive financial solutions tailored to meet your unique needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:border-blue-300 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="bg-gradient-to-br from-blue-900 to-blue-800 text-white p-4 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              <button
                onClick={scrollToContact}
                className="text-blue-900 font-semibold hover:text-amber-600 transition-colors inline-flex items-center space-x-2"
              >
                <span>Apply Now</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
