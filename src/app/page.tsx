'use client';

import { useState } from 'react';
import { ResumeData, Template } from '@/lib/types';
import { initialResumeData } from '@/lib/initial-data';
import ResumeForm from '@/components/resume-form';
import ResumePreview from '@/components/resume-preview';
import Header from '@/components/header';

export default function Home() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [selectedTemplate, setSelectedTemplate] = useState<Template>('modern');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:px-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8 xl:gap-12">
          <div className="lg:h-[calc(100vh-10rem)] lg:overflow-y-auto lg:pr-4">
            <ResumeForm
              initialData={resumeData}
              onUpdate={setResumeData}
            />
          </div>
          <div className="lg:h-[calc(100vh-10rem)] lg:overflow-y-auto mt-8 lg:mt-0">
             <ResumePreview
                resumeData={resumeData}
                template={selectedTemplate}
                onTemplateChange={setSelectedTemplate}
                onDownload={handlePrint}
              />
          </div>
        </div>
      </main>
    </div>
  );
}
