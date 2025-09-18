import React from 'react';
import { ArrowDown, Database, Code, Brain } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0">
            <div className="overflow-hidden">
              <p className="text-indigo-600 dark:text-indigo-400 font-semibold mb-2 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
                Hi, my name is
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4 animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
                Mohammed Amine <br />
                <span className="text-indigo-600 dark:text-indigo-400">El Hilali</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-700 dark:text-gray-300 mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
                AI Engineer & Data Specialist
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 animate-fade-in-up opacity-0" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
                First-year Master's student specializing in artificial intelligence. 
                Passionate about creating intelligent systems that solve real-world problems.
              </p>
              <div className="flex flex-wrap gap-4 animate-fade-in-up opacity-0" style={{ animationDelay: '1s', animationFillMode: 'forwards' }}>
                <a 
                  href="#projects" 
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-lg hover:shadow-xl"
                >
                  View My Work
                </a>
                <a 
                  href="#contact" 
                  className="px-6 py-3 bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 font-medium rounded-lg border-2 border-indigo-600 dark:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-gray-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96 animate-fade-in opacity-0" style={{ animationDelay: '1.2s', animationFillMode: 'forwards' }}>
              <div className="absolute inset-0 bg-indigo-600 dark:bg-indigo-500 rounded-full opacity-10 animate-pulse" style={{ animationDuration: '3s' }}></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Brain size={100} className="text-indigo-600 dark:text-indigo-400" />
              </div>
              
              <div className="absolute top-6 left-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg animate-float" style={{ animationDelay: '0.2s' }}>
                <Code size={24} className="text-indigo-600 dark:text-indigo-400" />
              </div>
              
              <div className="absolute bottom-6 right-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg animate-float" style={{ animationDelay: '0.4s' }}>
                <Database size={24} className="text-teal-600 dark:text-teal-400" />
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
          <a href="#about" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;