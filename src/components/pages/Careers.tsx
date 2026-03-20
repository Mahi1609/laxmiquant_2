import React from 'react';
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle } from 'lucide-react';

export const Careers: React.FC = () => {
  const jobs = [
    {
      id: 1,
      title: "Senior Frontend Instructor",
      department: "Education",
      location: "Remote / Hybrid",
      type: "Full-time",
      description: "We are looking for an experienced React developer with a passion for teaching to lead our advanced frontend cohort."
    },
    {
      id: 2,
      title: "Student Success Manager",
      department: "Operations",
      location: "Silicon Valley, CA",
      type: "Full-time",
      description: "Help our students navigate their learning journey and achieve their career goals through mentorship and support."
    },
    {
      id: 3,
      title: "Curriculum Developer (Data Science)",
      department: "Education",
      location: "Remote",
      type: "Contract",
      description: "Design and update our data science curriculum to ensure it meets current industry standards and practices."
    },
    {
      id: 4,
      title: "Marketing Specialist",
      department: "Marketing",
      location: "New York, NY",
      type: "Full-time",
      description: "Drive our growth by creating compelling content and managing digital marketing campaigns."
    }
  ];

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Join Our Team</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Help us shape the future of tech education. We're looking for passionate individuals to join our mission.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold mb-6">Why work with us?</h2>
            <div className="space-y-6">
              {[
                "Competitive salary and equity",
                "Remote-first culture",
                "Unlimited paid time off",
                "Health, dental, and vision insurance",
                "Professional development budget",
                "Annual company retreats"
              ].map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-blue-50 rounded-xl">
              <h3 className="font-bold text-blue-900 mb-2">Don't see a fit?</h3>
              <p className="text-blue-800 text-sm mb-4">
                We're always looking for talent. Send us your resume and we'll keep you in mind for future openings.
              </p>
              <button className="text-blue-600 font-semibold text-sm hover:text-blue-700">
                Email Careers &rarr;
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Open Positions</h2>
            <div className="space-y-4">
              {jobs.map((job) => (
                <div key={job.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Briefcase className="w-4 h-4 mr-1" /> {job.department}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" /> {job.location}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" /> {job.type}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <span className="inline-flex items-center px-4 py-2 border border-blue-600 text-sm font-medium rounded-lg text-blue-600 bg-white hover:bg-blue-50 transition-colors">
                        Apply Now
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {job.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
