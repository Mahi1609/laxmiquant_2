import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  setPage: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setPage }) => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-bold mb-4">LaxmiQuant</h3>
            <p className="text-gray-400 text-sm mb-4">
              Empowering the next generation of tech leaders through innovative education and hands-on training.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button onClick={() => setPage('about')} className="hover:text-white transition-colors text-left w-full">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => setPage('programs')} className="hover:text-white transition-colors text-left w-full">
                  Our Programs
                </button>
              </li>
              <li>
                <button onClick={() => setPage('testimonials')} className="hover:text-white transition-colors text-left w-full">
                  Success Stories
                </button>
              </li>
              <li>
                <button onClick={() => setPage('blog')} className="hover:text-white transition-colors text-left w-full">
                  Blog
                </button>
              </li>
              <li>
                <button onClick={() => setPage('careers')} className="hover:text-white transition-colors text-left w-full">
                  Careers
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Programs</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button onClick={() => setPage('programs')} className="hover:text-white transition-colors text-left w-full">
                  Web Development
                </button>
              </li>
              <li>
                <button onClick={() => setPage('programs')} className="hover:text-white transition-colors text-left w-full">
                  Data Science
                </button>
              </li>
              <li>
                <button onClick={() => setPage('programs')} className="hover:text-white transition-colors text-left w-full">
                  Digital Marketing
                </button>
              </li>
              <li>
                <button onClick={() => setPage('programs')} className="hover:text-white transition-colors text-left w-full">
                  UI/UX Design
                </button>
              </li>
              <li>
                <button onClick={() => setPage('programs')} className="hover:text-white transition-colors text-left w-full">
                  Cloud Computing
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 mt-0.5 shrink-0" />
                <span>Kothrud, Pune</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-2 shrink-0" />
                <span>+91 9970953387</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-2 shrink-0" />
                <span>admissions@laxmiquant.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} LaxmiQuant Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
