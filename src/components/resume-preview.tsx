'use client';

import { useState } from 'react';
import type { ResumeData, Template } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, Eye, Loader2, ChevronDown, Bot, Wand2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import ModernTemplate from '@/components/templates/modern-template';
import ClassicTemplate from '@/components/templates/classic-template';
import CreativeTemplate from '@/components/templates/creative-template';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { runAssistantWithAI } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import StyleControls from './style-controls';


interface AiAssistantProps {
  resumeData: ResumeData;
  onUpdate: (data: ResumeData) => void;
  onStyleChange: (css: string) => void;
}

function AiAssistant({ resumeData, onUpdate, onStyleChange }: AiAssistantProps) {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (!prompt) return;
    setIsLoading(true);
    try {
      const result = await runAssistantWithAI(prompt, resumeData);
      if (result.success && result.data) {
        if (result.data.css) {
          onStyleChange(result.data.css);
        }
        if (result.data.resumeData) {
          onUpdate(result.data.resumeData);
        }
        toast({
          title: 'Assistant Update',
          description: result.data.response || 'Your resume has been updated.',
        });
      } else {
        toast({
          title: 'Assistant Failed',
          description: result.error || 'Could not process your request.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'An unexpected error occurred.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
      setPrompt('');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Bot /> AI Assistant</CardTitle>
        <CardDescription>Tell me what you want to change about your resume—content or style.</CardDescription>
      </CardHeader>
      <CardContent>
         <Input
            placeholder='e.g., "Make section titles blue and bold"'
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSubmit())}
            disabled={isLoading}
          />
      </CardContent>
      <CardFooter>
        <Button onClick={handleSubmit} disabled={isLoading || !prompt} className="w-full">
            {isLoading ? <Loader2 className="animate-spin" /> : <Wand2 />}
            Update with AI
        </Button>
      </CardFooter>
    </Card>
  );
}


interface ResumePreviewProps {
  resumeData: ResumeData;
  template: Template;
  onTemplateChange: (template: Template) => void;
  onDownloadDoc: () => void;
  onDownloadPdf: () => void;
  onUpdate: (data: ResumeData) => void;
  isDownloading: boolean;
}

const initialDynamicStyles = {
  backgroundColor: '#ffffff',
  fontColor: '#000000',
  fontSize: '12px',
  textAlign: 'left' as 'left' | 'center' | 'right',
};

export default function ResumePreview({
  resumeData,
  template,
  onTemplateChange,
  onDownloadDoc,
  onDownloadPdf,
  onUpdate,
  isDownloading,
}: ResumePreviewProps) {
  const [customCss, setCustomCss] = useState('');
  const [dynamicStyles, setDynamicStyles] = useState(initialDynamicStyles);
  

  const renderTemplate = () => {
    const props = { data: resumeData, onUpdate, isPreview: true };
    switch (template) {
      case 'modern':
        return <ModernTemplate {...props} />;
      case 'classic':
        return <ClassicTemplate {...props} />;
      case 'creative':
        return <CreativeTemplate {...props} />;
      default:
        return <ModernTemplate {...props} />;
    }
  };

  const handleStyleChange = (newStyles: Partial<typeof dynamicStyles>) => {
    setDynamicStyles(prev => ({ ...prev, ...newStyles }));
  };
  
  const handleResetStyles = () => {
    setCustomCss('');
    setDynamicStyles(initialDynamicStyles);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <div id="resume-controls" className="flex items-center justify-between mb-4 p-4 bg-card rounded-lg shadow-sm print:hidden">
          <div className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-primary" />
            <h2 className="font-headline text-lg font-bold">Preview</h2>
          </div>
          <div className="flex items-center gap-4">
            <Select value={template} onValueChange={(value) => onTemplateChange(value as Template)}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Select Template" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="modern">Modern</SelectItem>
                <SelectItem value="classic">Classic</SelectItem>
                <SelectItem value="creative">Creative</SelectItem>
              </SelectContent>
            </Select>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button disabled={isDownloading}>
                  {isDownloading ? <Loader2 className="animate-spin" /> : <Download />}
                  {isDownloading ? 'Downloading...' : 'Download'}
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={onDownloadDoc}>Download DOC</DropdownMenuItem>
                <DropdownMenuItem onClick={onDownloadPdf}>Download PDF</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div id="printable-area" className="resume-preview">
          <style>{`
            .focus-ring {
              outline: 2px solid hsl(var(--primary));
              outline-offset: 2px;
              box-shadow: 0 0 0 4px hsla(var(--primary), 0.2);
            }
            .resume-preview button {
              display: none;
            }
            #resume-paper {
              background-color: ${dynamicStyles.backgroundColor};
              color: ${dynamicStyles.fontColor};
              font-size: ${dynamicStyles.fontSize};
              text-align: ${dynamicStyles.textAlign};
            }
            ${customCss}
          `}</style>
          <div
            id="resume-paper"
            className="bg-white rounded-lg shadow-lg p-8 md:p-12 mx-auto w-full max-w-[210mm] min-h-[297mm] text-black transition-all duration-300 ease-in-out"
            style={{ aspectRatio: '210 / 297' }}
          >
            {renderTemplate()}
          </div>
        </div>
      </div>
      <div className="lg:col-span-1 space-y-6">
        <AiAssistant 
          resumeData={resumeData}
          onUpdate={onUpdate}
          onStyleChange={(css) => setCustomCss(prevCss => prevCss + '\\n' + css)}
        />
        <StyleControls onStyleChange={handleStyleChange} onReset={handleResetStyles} />
      </div>
    </div>
  );
}
