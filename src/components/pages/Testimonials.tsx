import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      id: 1,
      name: "Michael Ross",
      role: "Frontend Developer at Google",
      content: "The curriculum at Acrheloes was exactly what I needed. It wasn't just theory; we built real apps. The career support was phenomenal in helping me prepare for my interviews.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 2,
      name: "Emily Blunt",
      role: "UX Designer at Airbnb",
      content: "I transitioned from marketing to design thanks to this program. The mentors were patient and the community was incredibly supportive. Best investment in myself ever.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      id: 3,
      name: "James Lee",
      role: "Data Analyst at Spotify",
      content: "Challenging but rewarding. The data science track is intense, but it prepares you well. I use the skills I learned here every single day at my job.",
      rating: 4,
      image: "https://randomuser.me/api/portraits/men/86.jpg"
    },
    {
      id: 4,
      name: "Sarah Connor",
      role: "Freelance Web Developer",
      content: "I wanted the freedom to work from anywhere. Acrheloes gave me the technical foundation to start my own freelance business. Highly recommend!",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/68.jpg"
    }
  ];

  return (
    <div className="bg-blue-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Testimonials</h2>
          <h1 className="mt-2 text-4xl font-bold text-gray-900">What Our Students Say</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
              <Quote className="absolute top-8 right-8 w-10 h-10 text-gray-100 fill-current" />
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < review.rating ? 'text-amber-400 fill-current' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic text-lg leading-relaxed relative z-10">
                "{review.content}"
              </p>
              <div className="flex items-center">
                <img 
                  src={review.image} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-white shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <p className="text-sm text-gray-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-blue-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Ready to start your journey?</h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Join our next cohort and become part of our success story.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors">
              Apply Now
            </button>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
