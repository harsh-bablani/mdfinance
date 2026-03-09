import { Target, Users, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-amber-50 via-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Financial team"
              className="rounded-2xl shadow-2xl"
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              About <span className="text-blue-900">MD Finance Solutions</span>
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              MD Finance Solutions helps individuals and businesses get the right financial support through trusted loan services. We assist with home loans, car finance, gold loans, business funding, and mortgage solutions.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our goal is to simplify the loan process and provide reliable guidance so clients can achieve their financial goals with confidence.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="bg-blue-900 text-white p-4 rounded-xl inline-block mb-3">
                  <Target size={28} />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Our Mission</h3>
                <p className="text-gray-600 text-sm mt-2">Simplify finance</p>
              </div>
              <div className="text-center">
                <div className="bg-amber-500 text-white p-4 rounded-xl inline-block mb-3">
                  <Users size={28} />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Client First</h3>
                <p className="text-gray-600 text-sm mt-2">Your success matters</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-900 text-white p-4 rounded-xl inline-block mb-3">
                  <Award size={28} />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Excellence</h3>
                <p className="text-gray-600 text-sm mt-2">Quality service</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
