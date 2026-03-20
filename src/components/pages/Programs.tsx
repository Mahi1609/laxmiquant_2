import React from 'react';
import { Clock, BarChart, Code, PenTool, Database, Cloud } from 'lucide-react';

export const Programs: React.FC = () => {
  const programs = [
    {
      id: 1,
      title: "Full Stack Web Development",
      category: "Development",
      icon: <Code className="w-8 h-8 text-blue-600" />,
      description: "Become a versatile developer capable of building complete web applications from scratch. Covers HTML, CSS, JavaScript, React, Node.js, and SQL.",
      duration: "6 Months",
      level: "Beginner to Advanced",
      projects: "10+ Real-world Projects"
    },
    {
      id: 2,
      title: "Apitude & Logical Reasoning",
      category: "Design",
      icon: <PenTool className="w-8 h-8 text-purple-600" />,
      description: "Sharpen your problem-solving skills with our comprehensive Aptitude and Logical Reasoning course. Perfect for cracking competitive exams and interviews.",
      duration: "4 Months",
      level: "Intermediate",
      projects: "5 Portfolio Cases"
    },
    {
      id: 3,
      title: "Data Science & Analytics",
      category: "Data",
      icon: <BarChart className="w-8 h-8 text-green-600" />,
      description: "Dive into data analysis, visualization, and machine learning using Python, Pandas, and Scikit-learn.",
      duration: "6 Months",
      level: "Intermediate",
      projects: "Captsone Project"
    },
    {
      id: 4,
      title: "Personal Branding & Portfolio Building",
      category: "Infrastructure",
      icon: <Cloud className="w-8 h-8 text-orange-600" />,
      description: "Learn to create a strong personal brand and build a compelling portfolio that showcases your skills and achievements.",
      duration: "3 Months",
      level: "Advanced",
      projects: "Live Deployment Labs"
    },
    {
      id: 5,
      title: "Backend Engineering",
      category: "Development",
      icon: <Database className="w-8 h-8 text-red-600" />,
      description: "Focus purely on server-side logic, API design, database management, and system architecture.",
      duration: "5 Months",
      level: "Intermediate",
      projects: "Scalable API Build"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Programs</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Industry-relevant courses designed to get you hired. Choose the path that matches your career goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div key={program.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 flex flex-col">
              <div className="p-8 flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    {program.icon}
                  </div>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full uppercase tracking-wide">
                    {program.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-6 line-clamp-3">
                  {program.description}
                </p>
                
                <div className="space-y-3 pt-6 border-t border-gray-100">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <BarChart className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{program.level}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Code className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{program.projects}</span>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-gray-50 rounded-b-xl border-t border-gray-100">
                <button className="w-full py-3 bg-white border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors">
                  View Syllabus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
