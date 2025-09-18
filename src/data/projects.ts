import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'baby-emotion',
    title: 'Baby Emotion Detection System',
    description: 'Advanced facial emotion recognition system specifically designed for infants, helping caregivers better understand and respond to babies\' emotional states using deep learning and computer vision.',
    longDescription: 'This project utilizes state-of-the-art deep learning techniques to analyze facial expressions of infants and detect their emotional states in real-time. The system can identify various emotions including happiness, sadness, discomfort, and distress, providing valuable insights for caregivers.',
    imageUrl: '/collage2.png',
    technologies: ['Python', 'TensorFlow', 'Computer Vision', 'Deep Learning', 'Emotion Recognition'],
    features: [
      'Real-time emotion detection',
      'Multiple emotion classification',
      'High accuracy and low latency',
      'User-friendly interface'
    ],
    demoUrl: 'https://example.com/demo',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'medical-ner',
    title: 'Clinical Named Entity Recognition',
    description: 'Advanced NLP model for extracting medical entities (genes, proteins, symptoms, diseases) from medical literature using distant supervision techniques for improved accuracy.',
    longDescription: 'This project implements a sophisticated Named Entity Recognition (NER) system specifically designed for medical text analysis. Using distant supervision techniques, it can accurately identify and extract various medical entities from scientific literature.',
    imageUrl: '/page2.png',
    technologies: ['Python', 'NLP', 'Machine Learning', 'Distant Supervision', 'Medical AI'],
    features: [
      'Entity extraction for genes, proteins, symptoms, and diseases',
      'Distant supervision learning',
      'High precision and recall rates',
      'Scalable architecture'
    ],
    demoUrl: 'https://drive.google.com/file/d/1pMQ_ni6kS_HX7jmpkk6Y6I8KS66SGjjq/view?usp=sharing',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'chami-robot',
    title: 'Chami - Interactive AI Robot',
    description: 'An advanced AI-powered robot capable of natural conversation, face tracking, emotion recognition, and multimodal interaction. Features include voice modulation, computer vision, and educational Q&A capabilities.',
    longDescription: 'An advanced AI-powered robot capable of natural conversation, face tracking, emotion recognition, and multimodal interaction. Features include voice modulation, computer vision, and educational Q&A capabilities.',
    imageUrl: 'https://images.pexels.com/photos/8566472/pexels-photo-8566472.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'TensorFlow', 'Computer Vision', 'NLP', 'Robotics'],
    features: [
      'Natural conversation capabilities',
      'Face tracking and emotion recognition',
      'Voice modulation',
      'Educational Q&A system'
    ],
    demoUrl: 'https://example.com/demo',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'driver-monitoring',
    title: 'Driver Monitoring System',
    description: 'Advanced driver monitoring system using YOLOv8 to detect driver behaviors including eye state, phone usage, smoking, and seatbelt wear. Implemented in a real-time simulator for testing.',
    longDescription: 'Advanced driver monitoring system using YOLOv8 to detect driver behaviors including eye state, phone usage, smoking, and seatbelt wear. Implemented in a real-time simulator for testing.',
    imageUrl: 'https://images.pexels.com/photos/7433833/pexels-photo-7433833.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'YOLOv8', 'Computer Vision', 'Deep Learning'],
    features: [
      'Real-time behavior detection',
      'Multiple behavior monitoring',
      'Simulator integration',
      'Alert system'
    ],
    demoUrl: 'https://example.com/demo',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'violence-detection',
    title: 'AI Violence Detection',
    description: 'Public violence detection system using artificial intelligence and computer vision techniques.',
    longDescription: 'Public violence detection system using artificial intelligence and computer vision techniques.',
    imageUrl: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'Computer Vision'],
    features: [
      'Real-time violence detection',
      'Multiple camera support',
      'Alert system',
      'Video recording'
    ],
    demoUrl: 'https://example.com/demo',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'soil-tillage-detection',
    title: 'Detection of Soil Tillage and Periods Using Remote Sensing',
    description: 'Designed a system using satellite imagery and vegetation indices (NDVI, NDTI) to detect soil tillage activities and periods with machine learning models.',
    longDescription: 'This project leverages satellite imagery and advanced vegetation indices including NDVI (Normalized Difference Vegetation Index) and NDTI (Normalized Difference Tillage Index) to accurately detect soil tillage activities and determine optimal tillage periods. The system uses machine learning models to analyze temporal changes in vegetation patterns and soil conditions.',
    imageUrl: 'https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'Remote Sensing', 'Machine Learning', 'NDVI', 'NDTI', 'Satellite Imagery'],
    features: [
      'Satellite imagery analysis',
      'Vegetation indices calculation (NDVI, NDTI)',
      'Temporal pattern recognition',
      'Machine learning-based detection',
      'Tillage period optimization'
    ],
    demoUrl: 'https://drive.google.com/file/d/1c8u4p3Kze4IsmcVWfz03zIcHqaS1hflD/view?usp=sharing',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'baby-crying-detection',
    title: 'AI-Based Baby Crying Detection System',
    description: 'A system that detects crying sounds in real-time using an AI model and sends results to a mobile app. Uses Flask and AI tools for real-time sound analysis and communication.',
    longDescription: 'A comprehensive system that combines artificial intelligence with real-time audio processing to detect baby crying sounds. The system uses advanced signal processing techniques and machine learning models to accurately identify crying patterns and immediately notify caregivers through a mobile application.',
    imageUrl: '/crying detection.jpg',
    technologies: ['Python', 'Flask', 'AI', 'Signal Processing', 'Mobile Development'],
    features: [
      'Real-time crying detection',
      'Mobile app integration',
      'Push notifications',
      'Sound analysis'
    ],
    demoUrl: 'https://drive.google.com/file/d/1tv6Bb5PgETmmORTMd15fWRBAIg3DJHlf/view?usp=sharing',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'baby-monitoring',
    title: 'Intelligent Baby Monitoring System',
    description: 'A mobile application that provides real-time monitoring of a baby\'s status, including temperature, humidity, CO2 levels, movement, and crying status with real-time notifications.',
    longDescription: 'A comprehensive IoT-based baby monitoring solution that tracks multiple environmental and physiological parameters. The system provides parents with real-time insights into their baby\'s well-being through continuous monitoring of environmental conditions and behavioral patterns.',
    imageUrl: '/GABY.jpg',
    technologies: ['React Native', 'IoT', 'AI', 'Real-time Data', 'Notifications'],
    features: [
      'Environmental monitoring',
      'Movement detection',
      'Real-time alerts',
      'Historical data tracking'
    ],
    demoUrl: 'https://drive.google.com/file/d/1tv6Bb5PgETmmORTMd15fWRBAIg3DJHlf/view?usp=sharing',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'morocco-recruitment',
    title: 'BI Dashboard for Morocco Recruitment',
    description: 'A Business Intelligence Dashboard for Recruitment in Morocco\'s Various Sectors covering demography, family, education, employment, and health.',
    longDescription: 'A comprehensive Business Intelligence solution designed to analyze recruitment trends across various sectors in Morocco. The dashboard provides insights into demographic patterns, educational backgrounds, employment statistics, and health indicators to support strategic decision-making in human resources.',
    imageUrl: '/BI.png',
    technologies: ['BI Tools', 'Data Visualization', 'Analytics', 'Dashboard Design'],
    features: [
      'Interactive dashboards',
      'Data analytics',
      'Sector-wise insights',
      'Custom reporting'
    ],
    demoUrl: 'https://example.com/demo',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'medical-diagnosis',
    title: 'Medical Diagnosis System',
    description: 'A diagnostic system for detecting more than 12 kidney diseases using an expert system built with Prolog, developed with Flask, HTML, CSS, and JavaScript.',
    longDescription: 'An intelligent medical diagnosis system that leverages expert system technology built with Prolog to diagnose various kidney diseases. The system incorporates medical knowledge and reasoning capabilities to provide accurate diagnostic suggestions based on patient symptoms and medical history.',
    imageUrl: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Prolog', 'Flask', 'Expert System', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Multiple disease detection',
      'Expert system integration',
      'User-friendly interface',
      'Diagnostic reporting'
    ],
    demoUrl: 'https://example.com/demo',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'pizzeria-management',
    title: 'Pizzeria Management System',
    description: 'A comprehensive web application for pizzeria management, featuring menu display, order processing, and billing system.',
    longDescription: 'A full-featured pizzeria management system that allows customers to browse menu items, place orders, and generate bills. The system includes an admin panel for menu management and order tracking, providing a complete solution for restaurant operations.',
    imageUrl: 'https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'BusterCSS'],
    features: [
      'Dynamic menu management',
      'Order processing system',
      'Automated billing',
      'Admin dashboard'
    ],
    demoUrl: 'https://example.com/demo',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'customer-satisfaction',
    title: 'Customer Satisfaction Classification',
    description: 'Machine learning project for analyzing and predicting customer satisfaction using various ML algorithms.',
    longDescription: 'A comprehensive machine learning project that implements multiple algorithms including Logistic Regression, Naive Bayes, SVM, Decision Trees, and Neural Networks to classify customer satisfaction levels. The project includes extensive data analysis, model comparison, and detailed insights into customer behavior patterns.',
    imageUrl: 'https://images.pexels.com/photos/1587014/pexels-photo-1587014.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Machine Learning'],
    features: [
      'Multiple ML algorithms implementation',
      'Comparative analysis',
      'Data visualization',
      'Model performance metrics'
    ],
    demoUrl: 'https://example.com/demo',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'marrakech-guide',
    title: 'Marrakech Travel Guide',
    description: 'Interactive web guide showcasing the best tourist destinations in Marrakech.',
    longDescription: 'A comprehensive travel guide website highlighting the most attractive tourist destinations in Marrakech. Features interactive maps, detailed location information, travel tips, and a rich photo gallery to help tourists plan their visit to this magnificent city.',
    imageUrl: '/morocco travel guide.png',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Interactive location maps',
      'Detailed destination information',
      'Travel tips and recommendations',
      'Photo gallery'
    ],
    demoUrl: 'https://example.com/demo',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'handwriting-system',
    title: 'Intelligent Handwriting System with Embedded Machine Integration',
    description: 'An advanced handwriting recognition system that combines machine learning with embedded systems for real-time handwriting analysis and digitization.',
    longDescription: 'This innovative project integrates cutting-edge machine learning algorithms with embedded hardware to create a comprehensive handwriting recognition system. The system can analyze handwritten text in real-time, convert it to digital format, and provide intelligent suggestions for improvement. It features advanced pattern recognition, natural language processing capabilities, and seamless integration with various embedded platforms for portable and efficient operation.',
    imageUrl: 'https://images.pexels.com/photos/261763/pexels-photo-261763.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Python', 'Machine Learning', 'Embedded Systems', 'Computer Vision', 'NLP', 'TensorFlow'],
    features: [
      'Real-time handwriting recognition',
      'Digital text conversion',
      'Pattern analysis and learning',
      'Embedded system integration',
      'Multi-language support',
      'Intelligent text suggestions'
    ],
    demoUrl: 'https://example.com/demo',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  },
  {
    id: 'travel-chatbot-rasa',
    title: 'Travel Booking Chatbot – Rasa (Arabic)',
    description: 'A multilingual Arabic chatbot for travel agencies using Rasa for natural language understanding and dialogue management with comprehensive booking capabilities.',
    longDescription: 'This sophisticated chatbot system was developed specifically for travel agencies, featuring full Arabic language support and advanced natural language understanding. Built with Rasa framework, it handles complex travel booking scenarios including flight reservations, hotel bookings, and itinerary management. The system incorporates custom intents, entity extraction, and dynamic API integrations to provide seamless user experiences in Arabic.',
    imageUrl: 'https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    technologies: ['Rasa', 'Python', 'TensorFlow', 'JavaScript', 'HTML', 'CSS', 'NLP', 'Arabic NLP'],
    features: [
      'Multilingual support (Arabic)',
      'Flight and hotel booking capabilities',
      'Custom intent recognition (Book Flight, Book Hotel, Change Option, Confirm Reservation)',
      'Entity extraction (city, dates, category, number of people)',
      'Dynamic API integration for real-time suggestions',
      'Interactive conversation flows with stories and rules',
      'Custom actions implementation',
      'Web interface integration',
      'Comprehensive documentation and demo videos'
    ],
    demoUrl: 'https://drive.google.com/file/d/1hpCrKbiMM4bQnGiotxDl8aFh8V_oJjft/view?usp=sharing',
    githubUrl: 'https://github.com/MohammedAmine0012',
    isPrivate: false
  }
];