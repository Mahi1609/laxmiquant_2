import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Calendar, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Bell,
  Search,
  PlayCircle,
  CheckCircle,
  Clock
} from 'lucide-react';

interface DashboardProps {
  setIsLoggedIn: (status: boolean) => void;
  setPage: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setIsLoggedIn, setPage }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPage('home');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center text-blue-600 font-bold text-xl cursor-pointer" onClick={() => setPage('home')}>
            <BookOpen className="w-6 h-6 mr-2" />
            <span>LMS Portal</span>
          </div>
        </div>
        
        <div className="flex-1 py-6 space-y-1">
          {[
            { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
            { id: 'courses', label: 'My Courses', icon: <BookOpen className="w-5 h-5" /> },
            { id: 'schedule', label: 'Schedule', icon: <Calendar className="w-5 h-5" /> },
            { id: 'messages', label: 'Messages', icon: <MessageSquare className="w-5 h-5" /> },
            { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === item.id
                  ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {item.icon}
              <span className="ml-3">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Top Header */}
        <header className="bg-white shadow-sm sticky top-0 z-10 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center flex-1">
            <div className="md:hidden mr-4">
               {/* Mobile menu trigger placeholder */}
               <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <div className="relative w-full max-w-md hidden md:block">
              <input 
                type="text" 
                placeholder="Search courses, lessons..." 
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-gray-100 relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center space-x-2">
              <img 
                src="https://randomuser.me/api/portraits/men/32.jpg" 
                alt="Profile" 
                className="w-8 h-8 rounded-full border border-gray-200"
              />
              <span className="text-sm font-medium text-gray-700 hidden sm:block">John Doe</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Welcome Banner */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-8 text-white">
                <h1 className="text-2xl font-bold mb-2">Welcome back, John! 👋</h1>
                <p className="opacity-90">You have 2 lessons to complete today. Keep up the good work!</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-gray-500 text-sm">Courses in Progress</p>
                      <h3 className="text-3xl font-bold mt-1">3</h3>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <BookOpen className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-gray-500 text-sm">Completed Lessons</p>
                      <h3 className="text-3xl font-bold mt-1">24</h3>
                    </div>
                    <div className="p-2 bg-green-50 rounded-lg">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                  <p className="text-sm text-green-600 flex items-center">
                    <span className="font-bold mr-1">+12%</span> from last week
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-gray-500 text-sm">Learning Hours</p>
                      <h3 className="text-3xl font-bold mt-1">42h</h3>
                    </div>
                    <div className="p-2 bg-purple-50 rounded-lg">
                      <Clock className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div className="bg-purple-600 h-1.5 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                </div>
              </div>

              {/* Current Course */}
              <h2 className="text-lg font-bold text-gray-900 mt-8 mb-4">Continue Learning</h2>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-64 h-48 md:h-auto bg-gray-200 relative">
                    <img 
                      src="https://images.unsplash.com/photo-1559842135-8d5e4214ae77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBvbiUyMGxhcHRvcCUyMHNjcmVlbnxlbnwxfHx8fDE3NzA5MTc2MDR8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                      alt="Course Thumbnail" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                      <PlayCircle className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  <div className="p-6 flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Web Development</span>
                      <span className="text-sm text-gray-500">2h 15m remaining</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Advanced React Patterns</h3>
                    <p className="text-gray-600 mb-4 text-sm">
                      Master the art of reusable components and efficient state management using Context API and custom hooks.
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex-1 mr-6">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-medium text-gray-900">65%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                        </div>
                      </div>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                        Resume
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Upcoming Live Classes */}
              <div className="grid md:grid-cols-2 gap-6">
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-4">Upcoming Live Classes</h3>
                    <div className="space-y-4">
                      {[
                        { title: "System Design Q&A", time: "Today, 4:00 PM", author: "Sarah Jenkins" },
                        { title: "React Hooks Deep Dive", time: "Tomorrow, 2:00 PM", author: "David Chen" }
                      ].map((cls, idx) => (
                        <div key={idx} className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                           <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 font-bold mr-3">
                             {cls.time.split(',')[0].substring(0, 3)}
                           </div>
                           <div>
                             <h4 className="font-medium text-gray-900 text-sm">{cls.title}</h4>
                             <p className="text-xs text-gray-500">{cls.time} • {cls.author}</p>
                           </div>
                        </div>
                      ))}
                    </div>
                 </div>
                 
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-4">Notice Board</h3>
                    <div className="space-y-4">
                       <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                         <h4 className="font-medium text-yellow-800 text-sm mb-1">System Maintenance</h4>
                         <p className="text-xs text-yellow-700">LMS will be down for maintenance on Sunday from 2AM to 4AM UTC.</p>
                       </div>
                       <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                         <h4 className="font-medium text-blue-800 text-sm mb-1">New Course Added</h4>
                         <p className="text-xs text-blue-700">"Introduction to GraphQL" is now available in your catalog.</p>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          )}
          
          {activeTab !== 'overview' && (
            <div className="flex flex-col items-center justify-center h-96 bg-white rounded-xl border border-dashed border-gray-300">
              <div className="p-4 bg-gray-50 rounded-full mb-4">
                 <Settings className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Work in Progress</h3>
              <p className="text-gray-500">The {activeTab} module is coming soon!</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
