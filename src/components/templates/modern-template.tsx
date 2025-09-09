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

export default function ModernTemplate({ data, onUpdate, isPreview }: TemplateProps) {
  const { personalInfo, experience, education, skills, projects, achievements, customSections } = data;
  
  const getSkillValue = (skill: any): string => {
    if (typeof skill === 'string') return skill;
    if (skill && typeof skill.value === 'string') return skill.value;
    return '';
  };
  
  const getAchievementValue = (achievement: any): string => {
    if (typeof achievement === 'string') return achievement;
    if (achievement && typeof achievement.value === 'string') return achievement.value;
    return '';
  };

  const validSkills = skills.map(getSkillValue).filter(Boolean);
  const validAchievements = (achievements || []).map(getAchievementValue).filter(Boolean);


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
    <div className="text-[10px] leading-snug">
      <header className="text-center mb-4 flex flex-col items-center">
        {personalInfo.photoUrl && (
          <div className="mb-2">
            <EditableImage 
              src={personalInfo.photoUrl} 
              alt={personalInfo.name}
              width={70}
              height={70}
              className="rounded-full"
              onSave={(v) => handleUpdate('personalInfo.photoUrl', v)}
              isPreview={isPreview}
            />
          </div>
        )}
        <h1 className="font-headline text-2xl font-bold text-gray-800 tracking-tight">
          <EditableField
              value={personalInfo.name || 'Your Name'}
              onSave={(v) => handleUpdate('personalInfo.name', v)}
              isPreview={isPreview}
            />
        </h1>
        <div className="flex justify-center items-center gap-x-3 gap-y-1 text-[9px] text-gray-600 mt-1 flex-wrap">
          {personalInfo.email && <div className="flex items-center gap-1"><Mail size={9} /> <EditableField value={personalInfo.email} onSave={(v) => handleUpdate('personalInfo.email', v)} isPreview={isPreview}/></div>}
          {personalInfo.phone && <div className="flex items-center gap-1"><Phone size={9} /> <EditableField value={personalInfo.phone} onSave={(v) => handleUpdate('personalInfo.phone', v)} isPreview={isPreview}/></div>}
          {personalInfo.address && <div className="flex items-center gap-1"><MapPin size={9} /> <EditableField value={personalInfo.address} onSave={(v) => handleUpdate('personalInfo.address', v)} isPreview={isPreview}/></div>}
          {personalInfo.linkedin && <div className="flex items-center gap-1"><Linkedin size={9} /> <EditableField value={personalInfo.linkedin} onSave={(v) => handleUpdate('personalInfo.linkedin', v)} isPreview={isPreview}/></div>}
          {personalInfo.website && <div className="flex items-center gap-1"><Globe size={9} /> <EditableField value={personalInfo.website} onSave={(v) => handleUpdate('personalInfo.website', v)} isPreview={isPreview}/></div>}
        </div>
      </header>

      <main>
        {personalInfo.summary && (
          <section className="mb-2">
            <h2 className="font-headline text-sm font-bold border-b-2 border-gray-200 pb-0.5 mb-1 text-gray-700">Summary</h2>
            <div className="text-gray-700 whitespace-pre-wrap">
              <EditableField
                value={personalInfo.summary}
                onSave={(v) => handleUpdate('personalInfo.summary', v)}
                isPreview={isPreview}
                isTextarea={true}
              />
            </div>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-2">
            <h2 className="font-headline text-sm font-bold border-b-2 border-gray-200 pb-0.5 mb-1 text-gray-700">Experience</h2>
            {experience.map((exp, index) => (
              <div key={exp.id} className="mb-2 last:mb-0">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-xs font-bold text-gray-800">
                     <EditableField value={exp.role || 'Role'} onSave={(v) => handleUpdate(`experience.${index}.role`, v)} isPreview={isPreview}/>
                  </h3>
                  <div className="text-[9px] text-gray-500">
                    <EditableField value={exp.startDate} onSave={(v) => handleUpdate(`experience.${index}.startDate`, v)} isPreview={isPreview}/> - <EditableField value={exp.endDate} onSave={(v) => handleUpdate(`experience.${index}.endDate`, v)} isPreview={isPreview}/>
                  </div>
                </div>
                <div className="text-[10px] font-medium text-gray-600">
                  <EditableField value={exp.company || 'Company'} onSave={(v) => handleUpdate(`experience.${index}.company`, v)} isPreview={isPreview}/>
                </div>
                 <EditableList
                    value={exp.description}
                    onSave={(v) => handleUpdate(`experience.${index}.description`, v)}
                    isPreview={isPreview}
                    className="text-gray-700 whitespace-pre-wrap text-[10px]"
                  />
              </div>
            ))}
          </section>
        )}

        {education.length > 0 && (
          <section className="mb-2">
            <h2 className="font-headline text-sm font-bold border-b-2 border-gray-200 pb-0.5 mb-1 text-gray-700">Education</h2>
            {education.map((edu, index) => (
              <div key={edu.id} className="mb-1 last:mb-0">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-xs font-bold text-gray-800">
                    <EditableField value={edu.institution || 'Institution'} onSave={(v) => handleUpdate(`education.${index}.institution`, v)} isPreview={isPreview}/>
                  </h3>
                   <div className="text-[9px] text-gray-500">
                     <EditableField value={edu.startDate} onSave={(v) => handleUpdate(`education.${index}.startDate`, v)} isPreview={isPreview}/> - <EditableField value={edu.endDate} onSave={(v) => handleUpdate(`education.${index}.endDate`, v)} isPreview={isPreview}/>
                    </div>
                </div>
                <div className="text-[10px] font-medium text-gray-600">
                  <EditableField value={edu.degree || 'Degree'} onSave={(v) => handleUpdate(`education.${index}.degree`, v)} isPreview={isPreview}/> {edu.gpa && `(GPA: <EditableField value={edu.gpa} onSave={(v) => handleUpdate('education.${index}.gpa', v)} isPreview={isPreview}/>)`}
                </div>
              </div>
            ))}
          </section>
        )}
        
        {projects.length > 0 && (
          <section className="mb-2">
            <h2 className="font-headline text-sm font-bold border-b-2 border-gray-200 pb-0.5 mb-1 text-gray-700">Projects</h2>
            {projects.map((proj, index) => (
              <div key={proj.id} className="mb-1.5 last:mb-0">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-xs font-bold text-gray-800">
                    <EditableField value={proj.name || 'Project Name'} onSave={(v) => handleUpdate(`projects.${index}.name`, v)} isPreview={isPreview}/>
                  </h3>
                   {proj.url && <a href={`//${proj.url}`} target="_blank" rel="noopener noreferrer" className="text-[9px] text-blue-600 hover:underline">(<EditableField value={proj.url} onSave={(v) => handleUpdate(`projects.${index}.url`, v)} isPreview={isPreview}/>)</a>}
                </div>
                 <div className="text-gray-700 whitespace-pre-wrap text-[10px]">
                  <EditableField value={proj.description} onSave={(v) => handleUpdate(`projects.${index}.description`, v)} isPreview={isPreview} isTextarea={true}/>
                </div>
              </div>
            ))}
          </section>
        )}
        
        {validAchievements.length > 0 && (
          <section className="mb-2">
            <h2 className="font-headline text-sm font-bold border-b-2 border-gray-200 pb-0.5 mb-1 text-gray-700">Achievements</h2>
            <ul className="list-disc pl-3.5 text-gray-700 space-y-0.5">
              {validAchievements.map((achievement, index) => (
                <li key={index}>
                  <EditableField value={achievement} onSave={(v) => handleUpdate(`achievements.${index}.value`, v)} isPreview={isPreview}/>
                </li>
              ))}
            </ul>
          </section>
        )}
        
        {customSections && customSections.length > 0 && (
          <>
            {customSections.map((section, index) => (
              <section key={section.id} className="mb-2">
                <h2 className="font-headline text-sm font-bold border-b-2 border-gray-200 pb-0.5 mb-1 text-gray-700">
                  <EditableField value={section.title || 'Custom Title'} onSave={(v) => handleUpdate(`customSections.${index}.title`, v)} isPreview={isPreview}/>
                </h2>
                <EditableList
                  value={section.content}
                  onSave={(v) => handleUpdate(`customSections.${index}.content`, v)}
                  isPreview={isPreview}
                  className="list-disc pl-3.5 text-gray-700 space-y-0.5"
                />
              </section>
            ))}
          </>
        )}

        {validSkills.length > 0 && (
          <section>
            <h2 className="font-headline text-sm font-bold border-b-2 border-gray-200 pb-0.5 mb-1 text-gray-700">Skills</h2>
            <div className="flex flex-wrap gap-1">
              {validSkills.map((skill, index) => (
                <span key={index} className="bg-gray-200 text-gray-700 text-[9px] font-medium px-1.5 py-0.5 rounded-full">
                  <EditableField value={skill} onSave={(v) => handleUpdate(`skills.${index}.value`, v)} isPreview={isPreview}/>
                </span>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
