'use client';

import { useState } from 'react';
import type { ResumeData, Template } from '@/lib/types';
import { initialResumeData } from '@/lib/initial-data';
import ResumeForm from '@/components/resume-form';
import ResumePreview from '@/components/resume-preview';
import Header from '@/components/header';
import { Button } from '@/components/ui/button';
import { ArrowRight, Edit } from 'lucide-react';
import { enhanceWithAI, generateSummaryWithAI } from './actions';

export default function Home() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [enhancedResumeData, setEnhancedResumeData] = useState<ResumeData | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template>('modern');
  const [view, setView] = useState<'form' | 'preview'>('form');
  const [isGenerating, setIsGenerating] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleGenerateResume = async () => {
    setIsGenerating(true);
    try {
      // Create a deep copy to avoid mutating the original state directly
      const enhancedData = JSON.parse(JSON.stringify(resumeData));

      // Generate Summary if it's empty
      if (!enhancedData.personalInfo.summary) {
        const summaryResult = await generateSummaryWithAI(enhancedData);
        if (summaryResult.success && summaryResult.data) {
          enhancedData.personalInfo.summary = summaryResult.data;
        }
      } else {
        // Or enhance the existing one
        const summaryResult = await enhanceWithAI(enhancedData.personalInfo.summary);
        if (summaryResult.success && summaryResult.data) {
          enhancedData.personalInfo.summary = summaryResult.data;
        }
      }

      // Enhance Experience Descriptions
      for (const exp of enhancedData.experience) {
        if (exp.description) {
          const expResult = await enhanceWithAI(exp.description);
          if (expResult.success && expResult.data) {
            exp.description = expResult.data;
          }
        }
      }

      // Enhance Project Descriptions
      for (const proj of enhancedData.projects) {
        if (proj.description) {
          const projResult = await enhanceWithAI(proj.description);
          if (projResult.success && projResult.data) {
            proj.description = projResult.data;
          }
        }
      }

      setEnhancedResumeData(enhancedData);
      setView('preview');
    } catch (error) {
      console.error("Error during AI enhancement:", error);
      // If enhancement fails, show the preview with original data
      setEnhancedResumeData(resumeData);
      setView('preview');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBackToForm = () => {
    setView('form');
    setEnhancedResumeData(null); // Clear enhanced data when going back
  };


  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:px-6 lg:py-8">
        {view === 'form' ? (
          <div className="max-w-4xl mx-auto">
            <ResumeForm
              initialData={resumeData}
              onUpdate={setResumeData}
            />
            <div className="mt-8 flex justify-end">
              <Button size="lg" onClick={handleGenerateResume} disabled={isGenerating}>
                {isGenerating ? 'Generating...' : 'Generate Resume & Preview'}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex justify-start mb-4">
              <Button variant="outline" onClick={handleBackToForm}>
                <Edit className="mr-2 h-4 w-4" />
                Back to Editor
              </Button>
            </div>
            <ResumePreview
              resumeData={enhancedResumeData || resumeData}
              template={selectedTemplate}
              onTemplateChange={setSelectedTemplate}
              onDownload={handlePrint}
            />
          </div>
        )}
      </main>
    </div>
  );
}
