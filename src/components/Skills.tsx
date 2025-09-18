import React from 'react';
import { skills } from '../data/skills';

const Skills: React.FC = () => {
  const categories = [
    { id: 'languages', label: 'Programming Languages' },
    { id: 'frameworks', label: 'Frameworks & Libraries' },
    { id: 'hardware', label: 'Hardware & IoT' },
    { id: 'databases', label: 'Databases' },
    { id: 'aiTools', label: 'AI & Data Science' },
    { id: 'other', label: 'Other Skills' }
  ];

  const SkillBar = ({ level }: { level: number }) => {
    return (
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
        <div 
          className="bg-indigo-600 dark:bg-indigo-400 h-2.5 rounded-full"
          style={{ width: `${level * 20}%` }}
        ></div>
      </div>
    );
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">My Skills</h2>
          <div className="w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive collection of my technical skills and proficiencies.
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category.id} className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {category.label}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {skills
                  .filter(skill => skill.category === category.id)
                  .map((skill) => (
                    <div 
                      key={skill.name} 
                      className="group bg-gray-50 dark:bg-gray-800 p-4 rounded-lg transition-transform hover:scale-105"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {skill.name}
                        </h4>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {skill.level * 20}%
                        </span>
                      </div>
                      <SkillBar level={skill.level} />
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;