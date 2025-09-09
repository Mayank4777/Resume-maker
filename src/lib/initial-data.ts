import type { ResumeData } from './types';

export const initialResumeData: ResumeData = {
  personalInfo: {
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    phone: '123-456-7890',
    address: '123 AI Lane, Techville, TS 54321',
    linkedin: 'linkedin.com/in/alexdoe',
    website: 'alexdoe.dev',
    summary:
      'Innovative and results-driven Software Engineer with 5+ years of experience in developing and scaling web applications. Proficient in JavaScript, React, and Node.js with a passion for creating seamless user experiences. Proven ability to work in fast-paced, collaborative environments.',
  },
  experience: [
    {
      id: 'exp1',
      company: 'Tech Solutions Inc.',
      role: 'Senior Software Engineer',
      startDate: 'Jan 2021',
      endDate: 'Present',
      description:
        '- Led the development of a new customer-facing dashboard using React and TypeScript, resulting in a 20% increase in user engagement.\n- Architected and implemented a scalable microservices backend with Node.js and Express, improving system reliability by 30%.\n- Mentored junior engineers, providing guidance on best practices and code reviews.',
    },
    {
      id: 'exp2',
      company: 'Innovate Co.',
      role: 'Software Engineer',
      startDate: 'Jun 2018',
      endDate: 'Dec 2020',
      description:
        '- Contributed to the development of a real-time collaborative editor, enhancing team productivity.\n- Developed and maintained RESTful APIs for the company\'s flagship product.\n- Optimized application performance, reducing page load times by 15%.',
    },
  ],
  education: [
    {
      id: 'edu1',
      institution: 'State University',
      degree: 'B.S. in Computer Science',
      startDate: 'Sep 2014',
      endDate: 'May 2018',
      gpa: '3.8',
    },
  ],
  skills: [
    { id: 'skill1', value: 'JavaScript' },
    { id: 'skill2', value: 'TypeScript' },
    { id: 'skill3', value: 'React' },
    { id: 'skill4', value: 'Node.js' },
    { id: 'skill5', value: 'Express' },
    { id: 'skill6', value: 'PostgreSQL' },
    { id: 'skill7', value: 'Docker' },
    { id: 'skill8', value: 'AWS' },
  ],
  projects: [
    {
      id: 'proj1',
      name: 'Portfolio Website',
      description: 'A personal portfolio website built with Next.js and deployed on Vercel to showcase my projects and skills.',
      url: 'alexdoe.dev',
    },
    {
      id: 'proj2',
      name: 'E-commerce Platform',
      description: 'A full-stack e-commerce site featuring product listings, a shopping cart, and a checkout process using Stripe.',
      url: 'github.com/alexdoe/e-commerce',
    },
  ],
};
