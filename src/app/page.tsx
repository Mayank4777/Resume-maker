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
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';


export default function Home() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [enhancedResumeData, setEnhancedResumeData] = useState<ResumeData | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template>('modern');
  const [view, setView] = useState<'form' | 'preview'>('form');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();
  
  const handleDownloadDoc = async () => {
    const previewElement = document.getElementById('resume-paper');
    if (!previewElement) return;

    setIsDownloading(true);
    try {
      // Temporarily remove focus rings for cleaner output
      const focusedElements = previewElement.querySelectorAll('.focus-ring');
      focusedElements.forEach(el => el.classList.remove('focus-ring'));

      const result = await generateDocx(previewElement.innerHTML);
      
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
  
  const handleDownloadPdf = async () => {
    const input = document.getElementById('resume-paper');
    if (!input) return;

    setIsDownloading(true);

    // Temporarily remove focus rings for cleaner output
    const focusedElements = input.querySelectorAll('.focus-ring');
    focusedElements.forEach(el => el.classList.remove('focus-ring'));
    
    try {
      const canvas = await html2canvas(input, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
      });
      const imgData = canvas.toDataURL('image/png');
      
      // A4 dimensions in points: 595.28 x 841.89
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const canvasAspectRatio = canvasWidth / canvasHeight;
      const pdfAspectRatio = pdfWidth / pdfHeight;

      let finalWidth, finalHeight;
      
      if (canvasAspectRatio > pdfAspectRatio) {
        finalWidth = pdfWidth;
        finalHeight = pdfWidth / canvasAspectRatio;
      } else {
        finalHeight = pdfHeight;
        finalWidth = pdfHeight * canvasAspectRatio;
      }
      
      const x = (pdfWidth - finalWidth) / 2;
      const y = (pdfHeight - finalHeight) / 2;
      
      pdf.addImage(imgData, 'PNG', x, y, finalWidth, finalHeight);
      pdf.save(`${(enhancedResumeData || resumeData).personalInfo.name}-resume.pdf`);
    } catch (e) {
       console.error(e);
       toast({
          title: 'PDF Download Failed',
          description: 'An unexpected error occurred while generating the PDF.',
          variant: 'destructive',
        });
    } finally {
       setIsDownloading(false);
    }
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
      
      if (resumeData.personalInfo.photoUrl?.startsWith('data:image')) {
        enhancedData.personalInfo.photoUrl = resumeData.personalInfo.photoUrl;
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
              onDownloadPdf={handleDownloadPdf}
              onUpdate={handlePreviewUpdate}
              isDownloading={isDownloading}
            />
          </div>
        )}
      </main>
    </div>
  );
}
