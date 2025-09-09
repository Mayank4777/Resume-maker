import type { ResumeData } from '@/lib/types';
import { Mail, Phone, Linkedin, Globe, MapPin } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export default function ClassicTemplate({ data }: TemplateProps) {
  const { personalInfo, experience, education, skills, projects, customSections } = data;

  const getSkillValue = (skill: any): string => {
    if (typeof skill === 'string') return skill;
    if (skill && typeof skill.value === 'string') return skill.value;
    return '';
  };

  const validSkills = skills.map(getSkillValue).filter(Boolean);

  return (
    <div className="text-sm font-serif">
      <header className="text-center mb-6">
        <h1 className="font-headline text-3xl font-bold tracking-wider uppercase text-gray-800">{personalInfo.name || 'Your Name'}</h1>
        <div className="flex justify-center items-center gap-x-4 gap-y-1 text-xs text-gray-500 mt-2 flex-wrap">
          {personalInfo.email && <div className="flex items-center gap-1.5">{personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center gap-1.5">| {personalInfo.phone}</div>}
          {personalInfo.address && <div className="flex items-center gap-1.5">| {personalInfo.address}</div>}
        </div>
         <div className="flex justify-center items-center gap-x-4 gap-y-1 text-xs text-gray-500 mt-1 flex-wrap">
          {personalInfo.linkedin && <a href={`//${personalInfo.linkedin}`} className="text-blue-600 hover:underline">{personalInfo.linkedin}</a>}
          {personalInfo.website && <a href={`//${personalInfo.website}`} className="text-blue-600 hover:underline">{personalInfo.website && `| ${personalInfo.website}`}</a>}
        </div>
      </header>
      
      <div className="border-t-2 border-gray-300 mb-6"></div>

      <main className="grid grid-cols-3 gap-8">
        <div className="col-span-2">
          {personalInfo.summary && (
            <section className="mb-6">
              <h2 className="font-headline text-base font-bold uppercase tracking-widest text-gray-600 mb-2">Summary</h2>
              <p className="text-gray-700 whitespace-pre-wrap">{personalInfo.summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section className="mb-6">
              <h2 className="font-headline text-base font-bold uppercase tracking-widest text-gray-600 mb-2">Experience</h2>
              {experience.map(exp => (
                <div key={exp.id} className="mb-4 last:mb-0">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-base font-bold text-gray-800">{exp.role || 'Role'}</h3>
                    <div className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</div>
                  </div>
                  <div className="text-sm font-medium text-gray-600 mb-1">{exp.company || 'Company'}</div>
                  <ul className="list-disc pl-5 text-gray-700 space-y-1">
                    {exp.description.split('\n').map((line, i) => line.trim() ? <li key={i}>{line.replace(/^- /, '')}</li> : null)}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section className="mb-6">
              <h2 className="font-headline text-base font-bold uppercase tracking-widest text-gray-600 mb-2">Projects</h2>
              {projects.map(proj => (
                <div key={proj.id} className="mb-3 last:mb-0">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-base font-bold text-gray-800">{proj.name || 'Project Name'}</h3>
                    {proj.url && <a href={`//${proj.url}`} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">({proj.url})</a>}
                  </div>
                  <p className="text-gray-700 whitespace-pre-wrap">{proj.description}</p>
                </div>
              ))}
            </section>
          )}

          {customSections.length > 0 && (
            <section>
              {customSections.map(section => (
                <div key={section.id} className="mb-6 last:mb-0">
                  <h2 className="font-headline text-base font-bold uppercase tracking-widest text-gray-600 mb-2">{section.title || 'Custom Section'}</h2>
                  <p className="text-gray-700 whitespace-pre-wrap">{section.content}</p>
                </div>
              ))}
            </section>
          )}
        </div>
        
        <div className="col-span-1">
          {education.length > 0 && (
            <section className="mb-6">
              <h2 className="font-headline text-base font-bold uppercase tracking-widest text-gray-600 mb-2">Education</h2>
              {education.map(edu => (
                <div key={edu.id} className="mb-2 last:mb-0">
                  <h3 className="text-base font-bold text-gray-800">{edu.degree || 'Degree'}</h3>
                  <div className="text-sm font-medium text-gray-600">{edu.institution || 'Institution'}</div>
                  <div className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</div>
                  {edu.gpa && <div className="text-xs text-gray-500">GPA: {edu.gpa}</div>}
                </div>
              ))}
            </section>
          )}

          {validSkills.length > 0 && (
            <section>
              <h2 className="font-headline text-base font-bold uppercase tracking-widest text-gray-600 mb-2">Skills</h2>
              <ul className="space-y-1">
                {validSkills.map((skill, index) => (
                  <li key={index} className="text-gray-700">{skill}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
