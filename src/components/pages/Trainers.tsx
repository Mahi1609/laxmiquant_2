import React from 'react';
import { Linkedin, Twitter, Globe } from 'lucide-react';

export const Trainers: React.FC = () => {
  const trainers = [
    {
      id: 1,
      name: "Laxmikant Shinde",
      role: "Lead Quantitative Aptitude Instructor",
      bio: "taught over 5000 students.",
      image: "src\\styles\\images\\laxmikant.jpeg",
      skills: ["Logic", "Mathematics", "Problem Solving"]
    },
    {
      id: 2,
      name: "Mahesh Yannawar",
      role: "Head of Data Science",
      bio: "PhD in Computer Science. David brings 10 years of experience in AI and Machine Learning from Silicon Valley startups.",
      image: "src/styles/images/Mahesh.jpeg",
      skills: ["Python", "TensorFlow", "SQL"]
    },
    {
      id: 3,
      name: "Anand Deshpande",
      role: "UX Design Mentor",
      bio: "Award-winning product designer. Priya focuses on user-centric design principles and helping students build compelling portfolios.",
      image: "src/styles/images/Anand.jpeg",
      skills: ["Figma", "User Research", "Prototyping"]
    }
  ];

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Meet Your Mentors</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Learn from industry experts who have walked the path before you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {trainers.map((trainer) => (
            <div key={trainer.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-bold mb-1">{trainer.name}</h3>
                <p className="text-blue-300 font-medium mb-4">{trainer.role}</p>
                <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {trainer.bio}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                  {trainer.skills.map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-white/10 rounded text-xs backdrop-blur-sm">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-300">
                  <a href="#" className="hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
                  <a href="#" className="hover:text-blue-400 transition-colors"><Twitter className="w-5 h-5" /></a>
                  <a href="#" className="hover:text-blue-400 transition-colors"><Globe className="w-5 h-5" /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
