import type { ResumeData } from '@/lib/types';
import { Mail, Phone, Linkedin, Globe, MapPin } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export default function ModernTemplate({ data }: TemplateProps) {
  const { personalInfo, experience, education, skills, projects, customSections } = data;
  
  // A helper to handle skills which can be an array of objects or strings
  const getSkillValue = (skill: any): string => {
    if (typeof skill === 'string') return skill;
    if (skill && typeof skill.value === 'string') return skill.value;
    return '';
  };

  const validSkills = skills.map(getSkillValue).filter(Boolean);

  return (
    <div className="text-sm">
      <header className="text-center mb-8">
        <h1 className="font-headline text-4xl font-bold text-gray-800 tracking-tight">{personalInfo.name || 'Your Name'}</h1>
        <div className="flex justify-center items-center gap-x-4 gap-y-1 text-xs text-gray-600 mt-3 flex-wrap">
          {personalInfo.email && <div className="flex items-center gap-1"><Mail size={12} /> {personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center gap-1"><Phone size={12} /> {personalInfo.phone}</div>}
          {personalInfo.address && <div className="flex items-center gap-1"><MapPin size={12} /> {personalInfo.address}</div>}
          {personalInfo.linkedin && <div className="flex items-center gap-1"><Linkedin size={12} /> {personalInfo.linkedin}</div>}
          {personalInfo.website && <div className="flex items-center gap-1"><Globe size={12} /> {personalInfo.website}</div>}
        </div>
      </header>

      <main>
        {personalInfo.summary && (
          <section className="mb-6">
            <h2 className="font-headline text-lg font-bold border-b-2 border-gray-200 pb-1 mb-2 text-gray-700">Summary</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{personalInfo.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className="font-headline text-lg font-bold border-b-2 border-gray-200 pb-1 mb-2 text-gray-700">Experience</h2>
            {experience.map(exp => (
              <div key={exp.id} className="mb-4 last:mb-0">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-base font-bold text-gray-800">{exp.role || 'Role'}</h3>
                  <div className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</div>
                </div>
                <div className="text-sm font-medium text-gray-600 mb-1">{exp.company || 'Company'}</div>
                <p className="text-gray-700 whitespace-pre-wrap text-sm">{exp.description}</p>
              </div>
            ))}
          </section>
        )}

        {education.length > 0 && (
          <section className="mb-6">
            <h2 className="font-headline text-lg font-bold border-b-2 border-gray-200 pb-1 mb-2 text-gray-700">Education</h2>
            {education.map(edu => (
              <div key={edu.id} className="mb-2 last:mb-0">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-base font-bold text-gray-800">{edu.institution || 'Institution'}</h3>
                  <div className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</div>
                </div>
                <div className="text-sm font-medium text-gray-600">{edu.degree || 'Degree'} {edu.gpa && `(GPA: ${edu.gpa})`}</div>
              </div>
            ))}
          </section>
        )}
        
        {projects.length > 0 && (
          <section className="mb-6">
            <h2 className="font-headline text-lg font-bold border-b-2 border-gray-200 pb-1 mb-2 text-gray-700">Projects</h2>
            {projects.map(proj => (
              <div key={proj.id} className="mb-3 last:mb-0">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-base font-bold text-gray-800">{proj.name || 'Project Name'}</h3>
                  {proj.url && <a href={`//${proj.url}`} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">({proj.url})</a>}
                </div>
                <p className="text-gray-700 whitespace-pre-wrap text-sm">{proj.description}</p>
              </div>
            ))}
          </section>
        )}

        {customSections.length > 0 && (
           <section className="mb-6">
            {customSections.map(section => (
                <div key={section.id} className="mb-6 last:mb-0">
                  <h2 className="font-headline text-lg font-bold border-b-2 border-gray-200 pb-1 mb-2 text-gray-700">{section.title || 'Custom Section'}</h2>
                  <p className="text-gray-700 whitespace-pre-wrap">{section.content}</p>
                </div>
              ))}
          </section>
        )}
        
        {validSkills.length > 0 && (
          <section>
            <h2 className="font-headline text-lg font-bold border-b-2 border-gray-200 pb-1 mb-2 text-gray-700">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {validSkills.map((skill, index) => (
                <span key={index} className="bg-gray-200 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full">{skill}</span>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
