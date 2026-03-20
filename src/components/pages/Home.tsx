import React from 'react';
import { ArrowRight, CheckCircle, Trophy, Users, Monitor } from 'lucide-react';

interface HomeProps {
  setPage: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setPage }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1758270705172-07b53627dfcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBzdHVkeWluZyUyMGxhcHRvcCUyMG1vZGVybnxlbnwxfHx8fDE3NzA5NjU1NjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Students learning"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="md:w-2/3">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Shape Your Future with <span className="text-blue-400">LaxmiQuant</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Industry-leading tech education designed to launch your career. 
              Join thousands of graduates working at top companies worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setPage('programs')}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-lg transition-all flex items-center justify-center"
              >
                Explore Programs <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button 
                onClick={() => setPage('login')}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg font-semibold text-lg transition-all"
              >
                Start Free Trial
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-blue-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-blue-100">Graduates</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-blue-100">Hiring Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-blue-100">Expert Trainers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Support Access</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose LaxmiQuant?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We don't just teach code; we build careers. Our comprehensive approach ensures you're ready for the modern workforce.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Monitor className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Project-Based Learning</h3>
              <p className="text-gray-600">
                Learn by doing. Build real-world applications that you can add to your portfolio and show to employers.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Expert Mentorship</h3>
              <p className="text-gray-600">
                Get guided by industry veterans who have worked at major tech giants. Weekly code reviews and career advice.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <Trophy className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Career Services</h3>
              <p className="text-gray-600">
                From resume building to mock interviews, our dedicated career team helps you land your dream job.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Programs Preview */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Programs</h2>
              <p className="text-gray-600">Explore our most in-demand courses.</p>
            </div>
            <button 
              onClick={() => setPage('programs')}
              className="hidden md:flex items-center text-blue-600 font-semibold hover:text-blue-700"
            >
              View All Programs <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Full Stack Development',
                image: 'https://images.unsplash.com/photo-1559842135-8d5e4214ae77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBvbiUyMGxhcHRvcCUyMHNjcmVlbnxlbnwxfHx8fDE3NzA5MTc2MDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
                desc: 'Master React, Node.js, and modern web technologies.',
                duration: '6 Months'
              },
              {
                title: 'Qunatitative Aptitude',
                image: 'https://images.unsplash.com/photo-1622117515670-fcb02499491f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWduJTIwd2lyZWZyYW1lfGVufDF8fHx8MTc3MDkxNzAxM3ww&ixlib=rb-4.1.0&q=80&w=1080',
                desc: 'Master quantitative aptitude and problem-solving skills.',
                duration: '4 Months'
              },
              {
                title: 'AI/ML Engineering',
                image: 'https://images.unsplash.com/photo-1769596722738-99460fa78dd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwc3RyYXRlZ3klMjBtZWV0aW5nfGVufDF8fHx8MTc3MDk0NTk5NXww&ixlib=rb-4.1.0&q=80&w=1080',
                desc: 'Learn about artificial intelligence and machine learning.',
                duration: '3 Months'
              }
            ].map((program, index) => (
              <div key={index} className="group rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-all cursor-pointer" onClick={() => setPage('programs')}>
                <div className="h-48 overflow-hidden">
                  <img src={program.image} alt={program.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <div className="text-xs font-semibold text-blue-600 mb-2 uppercase tracking-wider">{program.duration}</div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{program.title}</h3>
                  <p className="text-gray-600 mb-4">{program.desc}</p>
                  <div className="flex items-center text-blue-600 font-medium">
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <button 
              onClick={() => setPage('programs')}
              className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700"
            >
              View All Programs <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
