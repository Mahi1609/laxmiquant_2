import React from 'react';
import { Award, Users, Globe, BookOpen } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      {/* Intro Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">About LaxmiQuant</h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded in 2020, LaxmiQuant has rapidly grown into a premier destination for Aptitude and technology education. 
              Our name derives from the our lead trainer Laxmikant sir who pioneered the institute with 10 years of experience with helping 5000+ students. We are headquartered in Pune, India, and serve a global community of learners through our online platform.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We believe that quality education should be accessible, practical, and directly aligned with industry needs. 
              We bridge the gap between academic theory and professional reality.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <Award className="w-5 h-5 text-blue-600" />
                </div>
                <span className="font-medium text-gray-900">Certified Courses</span>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <span className="font-medium text-gray-900">Expert Mentors</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-8 -right-4 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <img 
              src="https://images.unsplash.com/photo-1762075314731-43d62a33c1f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBlZHVjYXRpb24lMjBjZW50ZXJ8ZW58MXx8fHwxNzcwOTY1NTYxfDA&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="Our Campus" 
              className="relative rounded-2xl shadow-2xl w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border-l-4 border-blue-600">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <Globe className="w-6 h-6 mr-2 text-blue-600" /> Our Mission
              </h3>
              <p className="text-gray-600">
                To democratize technology education by providing high-quality, affordable, and accessible training to anyone, anywhere in the world. We strive to empower individuals to change their lives through code and design.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border-l-4 border-purple-600">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <BookOpen className="w-6 h-6 mr-2 text-purple-600" /> Our Vision
              </h3>
              <p className="text-gray-600">
                To become the global standard for vocational tech training, creating a world where skills matter more than degrees, and where continuous learning is a lifestyle, not a chore.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Our Core Values</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { title: "Excellence", desc: "We never settle for good enough. We aim for the best in everything we teach." },
            { title: "Innovation", desc: "We constantly update our curriculum to match the latest tech trends." },
            { title: "Community", desc: "We foster a supportive environment where students help students." },
            { title: "Integrity", desc: "We are honest about outcomes and transparent in our operations." }
          ].map((val, idx) => (
            <div key={idx} className="text-center p-6 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors">
              <h3 className="text-xl font-bold mb-3 text-gray-900">{val.title}</h3>
              <p className="text-gray-600 text-sm">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
