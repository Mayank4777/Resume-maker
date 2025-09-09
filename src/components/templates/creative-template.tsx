import type { ResumeData } from '@/lib/types';
import { Mail, Phone, Linkedin, Globe, MapPin } from 'lucide-react';
import Image from 'next/image';

interface TemplateProps {
  data: ResumeData;
}

export default function CreativeTemplate({ data }: TemplateProps) {
  const { personalInfo, experience, education, skills, projects } = data;

  const getSkillValue = (skill: any): string => {
    if (typeof skill === 'string') return skill;
    if (skill && typeof skill.value === 'string') return skill.value;
    return '';
  };

  const validSkills = skills.map(getSkillValue).filter(Boolean);

  return (
    <div className="grid grid-cols-3 gap-8 text-sm">
      <aside className="col-span-1 bg-gray-100 p-6 rounded-lg">
        {personalInfo.photoUrl && (
          <div className="flex justify-center mb-6">
            <Image 
              src={personalInfo.photoUrl} 
              alt={personalInfo.name}
              width={120}
              height={120}
              className="rounded-full"
              data-ai-hint="profile photo"
            />
          </div>
        )}
        <section className="mb-6">
          <h2 className="font-headline text-base font-bold uppercase tracking-widest text-gray-600 mb-3">Contact</h2>
          <div className="space-y-2 text-xs">
            {personalInfo.email && <div className="flex items-center gap-2"><Mail size={14} /> <span>{personalInfo.email}</span></div>}
            {personalInfo.phone && <div className="flex items-center gap-2"><Phone size={14} /> <span>{personalInfo.phone}</span></div>}
            {personalInfo.address && <div className="flex items-center gap-2"><MapPin size={14} /> <span>{personalInfo.address}</span></div>}
            {personalInfo.linkedin && <div className="flex items-center gap-2"><Linkedin size={14} /> <a href={`//${personalInfo.linkedin}`} className="hover:underline">{personalInfo.linkedin}</a></div>}
            {personalInfo.website && <div className="flex items-center gap-2"><Globe size={14} /> <a href={`//${personalInfo.website}`} className="hover:underline">{personalInfo.website}</a></div>}
          </div>
        </section>

        {education.length > 0 && (
          <section className="mb-6">
            <h2 className="font-headline text-base font-bold uppercase tracking-widest text-gray-600 mb-3">Education</h2>
            {education.map(edu => (
              <div key={edu.id} className="mb-3 last:mb-0">
                <h3 className="font-bold text-gray-800">{edu.degree || 'Degree'}</h3>
                <div className="text-sm font-medium text-gray-600">{edu.institution || 'Institution'}</div>
                <div className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</div>
                {edu.gpa && <div className="text-xs text-gray-500">GPA: {edu.gpa}</div>}
              </div>
            ))}
          </section>
        )}

        {validSkills.length > 0 && (
          <section>
            <h2 className="font-headline text-base font-bold uppercase tracking-widest text-gray-600 mb-3">Skills</h2>
            <ul className="space-y-1 text-sm">
              {validSkills.map((skill, index) => (
                <li key={index} className="text-gray-700">{skill}</li>
              ))}
            </ul>
          </section>
        )}
      </aside>
      
      <main className="col-span-2 py-6">
        <header className="mb-8">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-gray-800">{personalInfo.name || 'Your Name'}</h1>
          <p className="font-headline text-lg text-primary mt-1">Frontend Developer</p>
        </header>
        
        {personalInfo.summary && (
          <section className="mb-6">
            <h2 className="font-headline text-lg font-bold uppercase tracking-widest text-primary mb-2">About Me</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{personalInfo.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className="font-headline text-lg font-bold uppercase tracking-widest text-primary mb-2">Work Experience</h2>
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
          <section>
            <h2 className="font-headline text-lg font-bold uppercase tracking-widest text-primary mb-2">Projects</h2>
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
      </main>
    </div>
  );
}
