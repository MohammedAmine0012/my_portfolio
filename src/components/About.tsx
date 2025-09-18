import React from 'react';
import { GraduationCap, Briefcase, Award, Code, Trophy } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Passionate AI Engineer with a focus on developing intelligent systems that solve real-world problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow-md transition-transform hover:scale-105">
              <div className="flex items-start">
                <div className="mr-4 bg-indigo-100 dark:bg-indigo-900/50 p-3 rounded-lg">
                  <GraduationCap size={24} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Education</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-700 dark:text-gray-300 font-medium">Master's in Artificial Intelligence</p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">2024 - Present</p>
                    </div>
                    <div>
                      <p className="text-gray-700 dark:text-gray-300 font-medium">Bachelor's in Mathematics and Computer Science</p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">2021 - 2024</p>
                    </div>
                    <div>
                      <p className="text-gray-700 dark:text-gray-300 font-medium">Baccalaureate in Mathematics</p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">2021</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow-md transition-transform hover:scale-105">
              <div className="flex items-start">
                <div className="mr-4 bg-indigo-100 dark:bg-indigo-900/50 p-3 rounded-lg">
                  <Trophy size={24} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Activities & Achievements</h3>
                  <div className="space-y-2">
                    <p className="text-gray-700 dark:text-gray-300">Active Member of University Robotics Club</p>
                    <p className="text-gray-700 dark:text-gray-300">Participated in Multiple Hackathons</p>
                    <p className="text-gray-700 dark:text-gray-300">Event Organization Experience</p>
                    <p className="text-gray-700 dark:text-gray-300">Robotics Competition Participant</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow-md transition-transform hover:scale-105">
              <div className="flex items-start">
                <div className="mr-4 bg-indigo-100 dark:bg-indigo-900/50 p-3 rounded-lg">
                  <Award size={24} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Specializations</h3>
                  <div className="space-y-2">
                    <p className="text-gray-700 dark:text-gray-300">Artificial Intelligence & Machine Learning</p>
                    <p className="text-gray-700 dark:text-gray-300">Computer Vision & Deep Learning</p>
                    <p className="text-gray-700 dark:text-gray-300">Robotics & Automation</p>
                    <p className="text-gray-700 dark:text-gray-300">Full Stack Development</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 shadow-lg">
            <div className="flex justify-center mb-6">
              <div className="bg-indigo-100 dark:bg-indigo-900/50 p-4 rounded-full">
                <Code size={32} className="text-indigo-600 dark:text-indigo-400" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-6">My Journey</h3>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300">
                I'm Mohammed Amine El Hilali, a 22-year-old AI engineer currently pursuing my Master's degree in Artificial Intelligence. My passion lies in creating intelligent systems that can solve real-world problems.
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                My academic journey began with a strong foundation in mathematics, leading to a Bachelor's degree in Mathematics and Computer Science. This combination has given me a unique perspective in approaching complex problems in AI and robotics.
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                As an active member of my university's robotics club, I've had the opportunity to work on exciting projects and participate in various competitions. This hands-on experience has enhanced my understanding of both theoretical and practical aspects of robotics and AI.
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                My technical expertise spans across multiple domains, from deep learning and computer vision to full-stack development. I'm particularly passionate about projects that combine AI with robotics, creating intelligent systems that can interact naturally with humans.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;