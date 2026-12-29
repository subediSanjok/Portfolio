import type { ExperienceItem, EducationItem } from '../types';

export const experienceData: ExperienceItem[] = [
  {
    id: 'nexusim',
    company: 'NexusIM',
    role: 'Mid-Level React Developer',
    period: 'Jan 2023 — Present',
    duration: '3 yrs 11 mos',
    location: 'Kupondole, Lalitpur',
    type: 'Full-time',
    description:
      'Developing interactive 2D/3D data center visualizations, cross-connect cable mapping features, SCADA equipment monitoring UIs, and WordPress websites.',
    responsibilities: [
      'Designed interactive 2D and 3D data center models showing racks, sensors, and other equipment, allowing users to click any component to view its data.',
      'Developed cross-connect features to map cable routes between racks, patch panels, and ports, displaying cable connections and cable flow.',
      'Developed SCADA system UI screens for viewing equipment and sensor data.',
      'Handled WordPress development, building websites with Elementor, HTML, CSS, and JavaScript.'
    ],
    technologies: [
      'React.js',
      '2D/3D Visualization',
      'SCADA UI',
      'JavaScript',
      'TypeScript',
      'WordPress',
      'Elementor',
      'HTML5',
      'CSS3'
    ]
  },
  {
    id: 'bizsoft-solution',
    company: 'BizSoft Solution Pvt. Ltd.',
    role: 'Associate Developer',
    period: 'May 2022 — Aug 2022',
    duration: '3 mos',
    location: 'Jawalakhel, Lalitpur',
    type: 'Full-time',
    description:
      'Contributed to enterprise ERP customization and reporting workflows on Microsoft Dynamics 365 Business Central.',
    responsibilities: [
      'Worked on Microsoft Dynamics 365 Business Central, an ERP system supporting finance, operations, supply chain, and customer relationships.',
      "Generated custom reports using AL, Business Central's programming language.",
      'Created user profiles and built AL functionality to download and export user information.'
    ],
    technologies: ['Dynamics 365 Business Central', 'AL', 'ERP Reporting']
  },
  {
    id: 'infography-technologies',
    company: 'Infography Technologies',
    role: 'Associate Developer',
    period: 'Aug 2021 — Apr 2022',
    duration: '8 mos',
    location: 'Jwagal, Lalitpur',
    type: 'Full-time',
    description:
      'Designed and built the front-end layouts and user interface for the company website using PHP and core web technologies.',
    responsibilities: [
      'Designed and developed the company website for Infography Technologies, handling front-end development with PHP.',
      'Built responsive page layouts and user interfaces for the website.'
    ],
    technologies: ['PHP', 'HTML5', 'CSS3', 'JavaScript', 'UI Layout']
  }
];

export const educationData: EducationItem[] = [
  {
    id: 'bsc-it',
    level: 'Bachelor (Undergraduate)',
    degree: 'Bachelor of Science in Information Technology (B.Sc. IT)',
    institution: 'Nagarjuna College of Information Technology, Lalitpur',
    board: 'Tribhuvan University (TU), Nepal',
    period: 'May 2024'
  },
  {
    id: 'plus-two',
    level: 'Higher Secondary (+2)',
    degree: 'Intermediate +2 Science',
    institution: 'Premier College, Kathmandu',
    board: 'National Examinations Board (NEB), Nepal',
    period: 'May 2017'
  },
  {
    id: 'slc',
    level: 'School (SLC / SEE)',
    degree: 'School Leaving Certificate (SLC)',
    institution: 'Himchuli Academy',
    board: 'National Examinations Board (NEB), Nepal',
    period: 'May 2015'
  }
];
