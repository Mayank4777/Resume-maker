'use client';

import { useState } from 'react';
import type { ResumeData, Template } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, Eye, Loader2, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import ModernTemplate from '@/components/templates/modern-template';
import ClassicTemplate from '@/components/templates/classic-template';
import CreativeTemplate from '@/components/templates/creative-template';
import AiStyleEditor from './ai-style-editor';
import AiContentEditor from './ai-content-editor';
import { EditableContent } from '@/lib/types';

interface ResumePreviewProps {
  resumeData: ResumeData;
  template: Template;
  onTemplateChange: (template: Template) => void;
  onDownloadDoc: () => void;
  onDownloadPdf: () => void;
  onUpdate: (data: ResumeData) => void;
  isDownloading: boolean;
}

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
  const [selectedContent, setSelectedContent] = useState<EditableContent | null>(null);

  const handleContentSelect = (path: string, value: string) => {
    setSelectedContent({ path, value });
  };
  
  const handleContentUpdate = (newValue: string) => {
    if (!selectedContent) return;
    
    const { path } = selectedContent;
    const keys = path.split('.');
    const newData = JSON.parse(JSON.stringify(resumeData));
    let current = newData;
    for (let i = 0; i < keys.length - 1; i++) {
      // Handle array indices
      if (Array.isArray(current) && !isNaN(parseInt(keys[i], 10))) {
        current = current[parseInt(keys[i], 10)];
      } else {
        current = current[keys[i]];
      }
    }
    current[keys[keys.length - 1]] = newValue;
    onUpdate(newData);
    setSelectedContent(null);
  };


  const renderTemplate = () => {
    const props = { data: resumeData, onUpdate, isPreview: true, onContentSelect: handleContentSelect };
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
        <AiContentEditor
          selectedContent={selectedContent}
          onContentUpdate={handleContentUpdate}
          onClear={() => setSelectedContent(null)}
        />
        <AiStyleEditor onStyleChange={setCustomCss} />
      </div>
    </div>
  );
}
