import React from 'react';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';

export const Blog: React.FC = () => {
  const posts = [
    {
      id: 1,
      title: "The Future of Web Development in 2024",
      excerpt: "Explore the emerging trends that are shaping the way we build the web, from AI-assisted coding to new frameworks.",
      author: "Sarah Jenkins",
      date: "March 15, 2024",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1559842135-8d5e4214ae77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBvbiUyMGxhcHRvcCUyMHNjcmVlbnxlbnwxfHx8fDE3NzA5MTc2MDR8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 2,
      title: "How to Switch Careers to Data Science",
      excerpt: "A step-by-step guide for professionals looking to transition into the high-demand field of data analytics and machine learning.",
      author: "David Chen",
      date: "March 10, 2024",
      category: "Career Advice",
      image: "https://images.unsplash.com/photo-1769596722738-99460fa78dd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwc3RyYXRlZ3klMjBtZWV0aW5nfGVufDF8fHx8MTc3MDk0NTk5NXww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 3,
      title: "Mastering UI/UX Principles",
      excerpt: "Understanding the core principles of design that create intuitive and engaging user experiences.",
      author: "Priya Patel",
      date: "March 05, 2024",
      category: "Design",
      image: "https://images.unsplash.com/photo-1622117515670-fcb02499491f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWduJTIwd2lyZWZyYW1lfGVufDF8fHx8MTc3MDkxNzAxM3ww&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Acrheloes Blog</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Insights, tutorials, and career advice from our team of experts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center text-sm text-blue-600 mb-3">
                  <Tag className="w-4 h-4 mr-1" />
                  <span className="font-semibold">{post.category}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors cursor-pointer">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 flex-1 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="border-t border-gray-100 pt-4 mt-auto flex justify-between items-center text-sm text-gray-500">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{post.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="inline-flex items-center px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors">
            Load More Posts <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
