import { Zap, FileText, Shield, Percent, HandHeart } from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Zap size={28} />,
    title: 'Fast Loan Approval',
    description: 'Quick processing and approval within 24-48 hours',
  },
  {
    icon: <FileText size={28} />,
    title: 'Minimum Documentation',
    description: 'Simple paperwork with hassle-free verification',
  },
  {
    icon: <Shield size={28} />,
    title: 'Trusted Financial Guidance',
    description: 'Expert advice from experienced financial consultants',
  },
  {
    icon: <Percent size={28} />,
    title: 'Competitive Interest Rates',
    description: 'Best rates in the market with flexible repayment options',
  },
  {
    icon: <HandHeart size={28} />,
    title: 'Support Throughout',
    description: 'Dedicated support at every step of your loan process',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-amber-400">MD Finance Solutions</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Your trusted partner for all financial needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/20 hover:border-amber-400/50 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="bg-amber-500 text-blue-900 p-4 rounded-xl inline-block mb-6">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-blue-100 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
