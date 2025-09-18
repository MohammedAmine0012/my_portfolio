import { Skill } from '../types';

export const skills: Skill[] = [
  // Programming Languages
  { name: 'Python', level: 5, category: 'languages' },
  { name: 'Java', level: 4, category: 'languages' },
  { name: 'C/C++', level: 4, category: 'languages' },
  { name: 'PHP', level: 3, category: 'languages' },
  { name: 'JavaScript', level: 4, category: 'languages' },
  
  // Frameworks & Libraries
  { name: 'TensorFlow', level: 4, category: 'frameworks' },
  { name: 'Pandas', level: 5, category: 'frameworks' },
  { name: 'Flask', level: 4, category: 'frameworks' },
  { name: 'React', level: 4, category: 'frameworks' },
  { name: 'React Native', level: 4, category: 'frameworks' },
  { name: 'PyTorch', level: 3, category: 'frameworks' },
  
  // Hardware & IoT
  { name: 'Jetson Nvidia', level: 4, category: 'hardware' },
  { name: 'Raspberry Pi', level: 5, category: 'hardware' },
  { name: 'Arduino', level: 4, category: 'hardware' },
  { name: 'ESP32', level: 4, category: 'hardware' },
  { name: 'Sensors & Actuators', level: 4, category: 'hardware' },
  
  // Databases
  { name: 'SQL', level: 4, category: 'databases' },
  { name: 'NoSQL', level: 3, category: 'databases' },
  { name: 'MongoDB', level: 3, category: 'databases' },
  
  // AI Tools
  { name: 'Machine Learning', level: 5, category: 'aiTools' },
  { name: 'Computer Vision', level: 4, category: 'aiTools' },
  { name: 'NLP', level: 4, category: 'aiTools' },
  { name: 'Data Analysis', level: 5, category: 'aiTools' },
  { name: 'Statistical Modeling', level: 4, category: 'aiTools' },
  { name: 'Deep Learning', level: 4, category: 'aiTools' },
  { name: 'YOLOv8', level: 4, category: 'aiTools' },
  { name: 'Emotion Recognition', level: 4, category: 'aiTools' },
  
  // Other
  { name: 'Git/Github', level: 4, category: 'other' },
  { name: 'Docker', level: 3, category: 'other' },
  { name: 'Cloud Services', level: 3, category: 'other' },
  { name: 'Robotics', level: 4, category: 'other' }
];