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

interface ResumePreviewProps {
  resumeData: ResumeData;
  template: Template;
  onTemplateChange: (template: Template) => void;
  onDownloadDoc: () => void;
  onUpdate: (data: ResumeData) => void;
  isDownloading: boolean;
}

export default function ResumePreview({
  resumeData,
  template,
  onTemplateChange,
  onDownloadDoc,
  onUpdate,
  isDownloading,
}: ResumePreviewProps) {
  const [customCss, setCustomCss] = useState('');

  const handlePrint = () => {
    window.print();
  };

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
                <DropdownMenuItem onClick={handlePrint}>Download PDF</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div id="printable-area" className="resume-preview">
          <style>{customCss}</style>
          <div
            id="resume-paper"
            className="bg-white rounded-lg shadow-lg p-8 md:p-12 mx-auto w-full max-w-[210mm] min-h-[297mm] text-black transition-all duration-300 ease-in-out"
            style={{ aspectRatio: '210 / 297' }}
          >
            {renderTemplate()}
          </div>
        </div>
      </div>
      <div className="lg:col-span-1">
        <AiStyleEditor onStyleChange={setCustomCss} />
      </div>
    </div>
  );
}
