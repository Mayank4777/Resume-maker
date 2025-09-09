import type { ResumeData } from './types';

export const initialResumeData: ResumeData = {
  personalInfo: {
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    phone: '123-456-7890',
    address: '123 Main Street, Anytown, USA',
    linkedin: 'linkedin.com/in/alexdoe',
    website: 'alexdoe.dev',
    summary: '',
    photoUrl: 'https://picsum.photos/120/120',
  },
  experience: [
    {
      id: 'exp1',
      company: 'Tech Solutions Inc.',
      role: 'Frontend Developer',
      startDate: '2020',
      endDate: 'Present',
      description: '- Developed and maintained responsive web applications using React and Next.js.\n- Collaborated with UI/UX designers to implement modern and intuitive user interfaces.\n- Optimized application performance, resulting in a 30% reduction in load times.',
    },
    {
      id: 'exp2',
      company: 'Web Innovations LLC',
      role: 'Junior Web Developer',
      startDate: '2018',
      endDate: '2020',
      description: '- Assisted in the development of client websites using HTML, CSS, and JavaScript.\n- Conducted testing and debugging to ensure cross-browser compatibility.\n- Gained experience with version control systems like Git.',
    }
  ],
  education: [
    {
      id: 'edu1',
      institution: 'University of Technology',
      degree: 'Bachelor of Science in Computer Science',
      startDate: '2014',
      endDate: '2018',
      gpa: '3.8',
    }
  ],
  skills: [
    { id: 'skill1', value: 'JavaScript' },
    { id: 'skill2', value: 'React' },
    { id: 'skill3', value: 'Next.js' },
    { id: 'skill4', value: 'TypeScript' },
    { id: 'skill5', value: 'Node.js' },
    { id: 'skill6', value: 'Tailwind CSS' },
    { id: 'skill7', value: 'HTML/CSS' },
    { id: 'skill8', value: 'Git' },
  ],
  projects: [
    {
      id: 'proj1',
      name: 'E-commerce Platform',
      description: 'A full-featured e-commerce website with product listings, a shopping cart, and a secure checkout process. Built with Next.js and integrated with Stripe for payments.',
      url: 'github.com/alexdoe/e-commerce',
    },
     {
      id: 'proj2',
      name: 'Portfolio Website',
      description: 'A personal portfolio website to showcase projects and skills, featuring a clean design and smooth animations.',
      url: 'alexdoe.dev',
    }
  ],
  achievements: [
    { id: 'achieve1', value: 'Employee of the Month, Tech Solutions Inc. - August 2021' },
    { id: 'achieve2', value: 'First Place, University Hackathon 2017' },
  ],
  customSections: [],
};
