import type { SkillItem } from '../types';

export const skillsData: SkillItem[] = [
  // Frontend
  { name: 'React.js', category: 'Frontend', proficiency: 'Advanced', description: 'Interactive dashboards, component architecture, hooks, state management' },
  { name: 'JavaScript (ES6+)', category: 'Frontend', proficiency: 'Advanced', description: 'Async/await, DOM manipulation, modular web development' },
  { name: 'TypeScript', category: 'Frontend', proficiency: 'Advanced', description: 'Strict typing, generics, maintainable UI interfaces' },
  { name: 'HTML5', category: 'Frontend', proficiency: 'Advanced', description: 'Semantic markup, accessibility, SEO structure' },
  { name: 'CSS3', category: 'Frontend', proficiency: 'Advanced', description: 'Responsive layouts, Flexbox/Grid, transitions' },
  { name: 'Tailwind CSS', category: 'Frontend', proficiency: 'Advanced', description: 'Utility-first design systems, responsive UI engineering' },
  { name: 'WordPress & Elementor', category: 'Frontend', proficiency: 'Proficient', description: 'Custom websites with Elementor, HTML, CSS, and JavaScript' },

  // Backend
  { name: 'Java', category: 'Backend', proficiency: 'Proficient', description: 'OOP, Spring Boot APIs, backend microservices' },
  { name: 'Python', category: 'Backend', proficiency: 'Proficient', description: 'Automation tools, file organization, OCR/document processing' },
  { name: 'PHP', category: 'Backend', proficiency: 'Proficient', description: 'Dynamic web pages and front-end template integration' },
  { name: 'Dynamics 365 (AL)', category: 'Backend', proficiency: 'Proficient', description: 'Microsoft Dynamics 365 Business Central reports, user profiles, AL exports' },

  // Database
  { name: 'MySQL', category: 'Database', proficiency: 'Proficient', description: 'Relational schema design, queries, and application persistence' },
  { name: 'PostgreSQL', category: 'Database', proficiency: 'Proficient', description: 'ACID-compliant databases for microservices' },

  // Cloud & Tools
  { name: 'Git & GitHub', category: 'Cloud & Tools', proficiency: 'Advanced', description: 'Version control, branching workflows, collaborative repositories' },
  { name: 'Docker', category: 'Cloud & Tools', proficiency: 'Proficient', description: 'Containerized development and multi-service orchestration' },

  // Specialty & Soft Skills
  { name: '2D/3D Data Center Modeling', category: 'Specialty', proficiency: 'Advanced', description: 'Interactive racks, sensors, equipment inspection, and cross-connect cable mapping' },
  { name: 'SCADA UI Systems', category: 'Specialty', proficiency: 'Proficient', description: 'Industrial equipment and sensor monitoring interfaces' },
  { name: '3D Designing', category: 'Specialty', proficiency: 'Proficient', description: 'Web-based 3D visual layouts and interactive spatial models' },
  { name: 'Communication & Teamwork', category: 'Specialty', proficiency: 'Advanced', description: 'Cross-functional collaboration; fluent in Nepali and working proficiency in English' }
];

export const skillCategories = ['All', 'Frontend', 'Backend', 'Database', 'Cloud & Tools', 'Specialty'] as const;
