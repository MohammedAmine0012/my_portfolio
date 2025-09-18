import React from 'react';
import { ArrowLeft, Mail, Github, Linkedin, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile: React.FC = () => {
  return (
    <div className="pt-20 pb-16 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/" 
          className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:underline mb-8"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Home
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 shadow-lg">
              <div className="w-48 h-48 mx-auto mb-6 relative">
                <div className="absolute inset-0 bg-indigo-600 dark:bg-indigo-500 rounded-full opacity-10"></div>
                <img
                  src="/DSC_0293.JPG"
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Mohammed Amine El Hilali
                </h1>
                <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-4">
                  AI Engineer
                </p>

                <div className="flex justify-center space-x-4 mb-6">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    <Github size={24} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/el-hilali-mohammed-amine-46374029a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    <Linkedin size={24} />
                  </a>
                  <a
                    href="mailto:contact@example.com"
                    className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    <Mail size={24} />
                  </a>
                </div>

                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors"
                >
                  <Download size={16} className="mr-2" />
                  Download Resume
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 shadow-lg mb-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                I'm a 22-year-old AI engineer currently pursuing my Master's degree in Artificial Intelligence. 
                My passion lies in creating intelligent systems that can solve real-world problems, particularly 
                in the areas of computer vision, robotics, and machine learning.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                With a strong foundation in mathematics and computer science, I approach complex problems 
                with a unique perspective. I'm particularly interested in projects that combine AI with 
                robotics, creating systems that can interact naturally with humans.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 shadow-lg">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Experience & Activities</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Robotics Club Member
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Active member of the university robotics club, participating in various competitions 
                    and projects. Contributed to the development of several autonomous robots and AI-powered systems.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Hackathon Participant
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Regular participant in hackathons, focusing on AI and robotics challenges. 
                    Developed innovative solutions under time constraints and collaborated with diverse teams.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Event Organizer
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Helped organize technical events and workshops at the university, promoting knowledge 
                    sharing and collaboration in the field of AI and robotics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;