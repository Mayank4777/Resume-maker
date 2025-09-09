
'use client';

import type { ResumeData } from '@/lib/types';
import { Mail, Phone, Linkedin, Globe, MapPin } from 'lucide-react';
import Image from 'next/image';
import { EditableField, EditableList, EditableImage } from '../editable-field';

interface TemplateProps {
  data: ResumeData;
  onUpdate: (data: ResumeData) => void;
  isPreview?: boolean;
}

export default function CreativeTemplate({ data, onUpdate, isPreview }: TemplateProps) {
  const { personalInfo, experience, education, skills, projects } = data;

  const getSkillValue = (skill: any): string => {
    if (typeof skill === 'string') return skill;
    if (skill && typeof skill.value === 'string') return skill.value;
    return '';
  };

  const validSkills = skills.map(getSkillValue).filter(Boolean);

  const handleUpdate = (path: string, value: string) => {
    const keys = path.split('.');
    const newData = JSON.parse(JSON.stringify(data));
    let current = newData;
    for (let i = 0; i < keys.length - 1; i++) {
      // Handle array indices
      if (Array.isArray(current) && !isNaN(parseInt(keys[i], 10))) {
        current = current[parseInt(keys[i], 10)];
      } else {
        current = current[keys[i]];
      }
    }
    current[keys[keys.length - 1]] = value;
    onUpdate(newData);
  };

  return (
    <div className="grid grid-cols-3 gap-6 text-xs leading-snug">
      <aside className="col-span-1 bg-gray-100 p-4 rounded-lg">
        {personalInfo.photoUrl && (
          <div className="flex justify-center mb-4">
            <EditableImage 
              src={personalInfo.photoUrl} 
              alt={personalInfo.name}
              width={90}
              height={90}
              className="rounded-full"
              onSave={(v) => handleUpdate('personalInfo.photoUrl', v)}
              isPreview={isPreview}
            />
          </div>
        )}
        <section className="mb-4">
          <h2 className="font-headline text-sm font-bold uppercase tracking-widest text-gray-600 mb-2">Contact</h2>
          <div className="space-y-1.5 text-[11px]">
            {personalInfo.email && <div className="flex items-center gap-2"><Mail size={12} /> <span><EditableField value={personalInfo.email} onSave={(v) => handleUpdate('personalInfo.email', v)} isPreview={isPreview}/></span></div>}
            {personalInfo.phone && <div className="flex items-center gap-2"><Phone size={12} /> <span><EditableField value={personalInfo.phone} onSave={(v) => handleUpdate('personalInfo.phone', v)} isPreview={isPreview}/></span></div>}
            {personalInfo.address && <div className="flex items-center gap-2"><MapPin size={12} /> <span><EditableField value={personalInfo.address} onSave={(v) => handleUpdate('personalInfo.address', v)} isPreview={isPreview}/></span></div>}
            {personalInfo.linkedin && <div className="flex items-center gap-2"><Linkedin size={12} /> <a href={`//${personalInfo.linkedin}`} className="hover:underline"><EditableField value={personalInfo.linkedin} onSave={(v) => handleUpdate('personalInfo.linkedin', v)} isPreview={isPreview}/></a></div>}
            {personalInfo.website && <div className="flex items-center gap-2"><Globe size={12} /> <a href={`//${personalInfo.website}`} className="hover:underline"><EditableField value={personalInfo.website} onSave={(v) => handleUpdate('personalInfo.website', v)} isPreview={isPreview}/></a></div>}
          </div>
        </section>

        {education.length > 0 && (
          <section className="mb-4">
            <h2 className="font-headline text-sm font-bold uppercase tracking-widest text-gray-600 mb-2">Education</h2>
            {education.map((edu, index) => (
              <div key={edu.id} className="mb-2 last:mb-0">
                <h3 className="font-bold text-gray-800"><EditableField value={edu.degree || 'Degree'} onSave={(v) => handleUpdate(`education.${index}.degree`, v)} isPreview={isPreview}/></h3>
                <div className="text-xs font-medium text-gray-600"><EditableField value={edu.institution || 'Institution'} onSave={(v) => handleUpdate(`education.${index}.institution`, v)} isPreview={isPreview}/></div>
                <div className="text-[10px] text-gray-500"><EditableField value={edu.startDate} onSave={(v) => handleUpdate(`education.${index}.startDate`, v)} isPreview={isPreview}/> - <EditableField value={edu.endDate} onSave={(v) => handleUpdate(`education.${index}.endDate`, v)} isPreview={isPreview}/></div>
                {edu.gpa && <div className="text-[10px] text-gray-500">GPA: <EditableField value={edu.gpa} onSave={(v) => handleUpdate(`education.${index}.gpa`, v)} isPreview={isPreview}/></div>}
              </div>
            ))}
          </section>
        )}

        {validSkills.length > 0 && (
          <section>
            <h2 className="font-headline text-sm font-bold uppercase tracking-widest text-gray-600 mb-2">Skills</h2>
            <ul className="space-y-1 text-xs">
              {validSkills.map((skill, index) => (
                <li key={index} className="text-gray-700"><EditableField value={skill} onSave={(v) => handleUpdate(`skills.${index}.value`, v)} isPreview={isPreview}/></li>
              ))}
            </ul>
          </section>
        )}
      </aside>
      
      <main className="col-span-2 py-4">
        <header className="mb-6">
          <h1 className="font-headline text-3xl font-bold tracking-tight text-gray-800"><EditableField value={personalInfo.name || 'Your Name'} onSave={(v) => handleUpdate('personalInfo.name', v)} isPreview={isPreview}/></h1>
          <div className="font-headline text-base text-primary mt-1"><EditableField value={personalInfo.role || 'Role'} onSave={(v) => handleUpdate('personalInfo.role', v)} isPreview={isPreview}/></div>
        </header>
        
        {personalInfo.summary && (
          <section className="mb-4">
            <h2 className="font-headline text-base font-bold uppercase tracking-widest text-primary mb-1.5">About Me</h2>
            <div className="text-gray-700 whitespace-pre-wrap"><EditableField value={personalInfo.summary} onSave={(v) => handleUpdate('personalInfo.summary', v)} isPreview={isPreview} isTextarea={true}/></div>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-4">
            <h2 className="font-headline text-base font-bold uppercase tracking-widest text-primary mb-1.5">Work Experience</h2>
            {experience.map((exp, index) => (
              <div key={exp.id} className="mb-3 last:mb-0">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-sm font-bold text-gray-800"><EditableField value={exp.role || 'Role'} onSave={(v) => handleUpdate(`experience.${index}.role`, v)} isPreview={isPreview}/></h3>
                  <div className="text-[10px] text-gray-500"><EditableField value={exp.startDate} onSave={(v) => handleUpdate(`experience.${index}.startDate`, v)} isPreview={isPreview}/> - <EditableField value={exp.endDate} onSave={(v) => handleUpdate(`experience.${index}.endDate`, v)} isPreview={isPreview}/></div>
                </div>
                <div className="text-xs font-medium text-gray-600 mb-0.5"><EditableField value={exp.company || 'Company'} onSave={(v) => handleUpdate(`experience.${index}.company`, v)} isPreview={isPreview}/></div>
                <EditableList
                  value={exp.description}
                  onSave={(v) => handleUpdate(`experience.${index}.description`, v)}
                  isPreview={isPreview}
                  className="list-disc pl-4 text-gray-700 space-y-0.5"
                />
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2 className="font-headline text-base font-bold uppercase tracking-widest text-primary mb-1.5">Projects</h2>
            {projects.map((proj, index) => (
              <div key={proj.id} className="mb-2 last:mb-0">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-sm font-bold text-gray-800"><EditableField value={proj.name || 'Project Name'} onSave={(v) => handleUpdate(`projects.${index}.name`, v)} isPreview={isPreview}/></h3>
                  {proj.url && <a href={`//${proj.url}`} target="_blank" rel="noopener noreferrer" className="text-[10px] text-blue-600 hover:underline">(<EditableField value={proj.url} onSave={(v) => handleUpdate(`projects.${index}.url`, v)} isPreview={isPreview}/>)</a>}
                </div>
                <div className="text-gray-700 whitespace-pre-wrap"><EditableField value={proj.description} onSave={(v) => handleUpdate(`projects.${index}.description`, v)} isPreview={isPreview} isTextarea={true}/></div>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
