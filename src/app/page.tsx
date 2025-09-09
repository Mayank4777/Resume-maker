'use client';

import { useState } from 'react';
import type { ResumeData, Template } from '@/lib/types';
import { initialResumeData } from '@/lib/initial-data';
import ResumeForm from '@/components/resume-form';
import ResumePreview from '@/components/resume-preview';
import Header from '@/components/header';
import { Button } from '@/components/ui/button';
import { ArrowRight, Edit } from 'lucide-react';
import { enhanceWithAI, generateSummaryWithAI, generateDocx } from './actions';
import { saveAs } from 'file-saver';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [enhancedResumeData, setEnhancedResumeData] = useState<ResumeData | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template>('modern');
  const [view, setView] = useState<'form' | 'preview'>('form');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();

  const handleDownloadDoc = async () => {
    // We target the #resume-paper element to get only the resume's HTML, excluding custom styles.
    const previewElement = document.getElementById('resume-paper');
    if (!previewElement) return;

    setIsDownloading(true);
    try {
      // Cloning the node to avoid modifying the original element
      const clonedElement = previewElement.cloneNode(true) as HTMLElement;
      // It's good practice to remove any elements that shouldn't be in the final document, like edit buttons.
      clonedElement.querySelectorAll('[data-editable-button]').forEach(el => el.remove());

      const result = await generateDocx(clonedElement.innerHTML);
      if (result.success && result.data) {
        const byteCharacters = atob(result.data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
        
        saveAs(blob, `${(enhancedResumeData || resumeData).personalInfo.name}-resume.docx`);
      } else {
        toast({
          title: 'Download Failed',
          description: result.error || 'Could not generate the document.',
          variant: 'destructive',
        });
      }
    } catch (e) {
      console.error(e);
       toast({
          title: 'Download Failed',
          description: 'An unexpected error occurred.',
          variant: 'destructive',
        });
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleGenerateResume = async () => {
    setIsGenerating(true);
    try {
      const enhancedData = JSON.parse(JSON.stringify(resumeData));

      if (!enhancedData.personalInfo.summary) {
        const summaryResult = await generateSummaryWithAI(enhancedData);
        if (summaryResult.success && summaryResult.data) {
          enhancedData.personalInfo.summary = summaryResult.data;
        }
      } else {
        const summaryResult = await enhanceWithAI(enhancedData.personalInfo.summary);
        if (summaryResult.success && summaryResult.data) {
          enhancedData.personalInfo.summary = summaryResult.data;
        }
      }

      for (const exp of enhancedData.experience) {
        if (exp.description) {
          const expResult = await enhanceWithAI(exp.description);
          if (expResult.success && expResult.data) {
            exp.description = expResult.data;
          }
        }
      }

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
      setEnhancedResumeData(resumeData);
      setView('preview');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBackToForm = () => {
    setView('form');
    // When going back to form, we should sync the changes from the preview
    if (enhancedResumeData) {
      setResumeData(enhancedResumeData);
    }
    setEnhancedResumeData(null); 
  };
  
  const handlePreviewUpdate = (updatedData: ResumeData) => {
    setEnhancedResumeData(updatedData);
  }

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
              onDownloadDoc={handleDownloadDoc}
              onDownloadPdf={handlePrint}
              onUpdate={handlePreviewUpdate}
              isDownloading={isDownloading}
            />
          </div>
        )}
      </main>
    </div>
  );
}
