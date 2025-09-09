'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { generateStyleWithAI } from '@/app/actions';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from './ui/scroll-area';

interface AiStyleEditorProps {
  onStyleChange: (css: string) => void;
}

export default function AiStyleEditor({ onStyleChange }: AiStyleEditorProps) {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedCss, setGeneratedCss] = useState('');
  const { toast } = useToast();

  const handleApplyStyle = async () => {
    if (!prompt) return;
    setIsLoading(true);
    try {
      const result = await generateStyleWithAI(prompt);
      if (result.success && result.data) {
        const newCss = generatedCss + '\n' + result.data;
        setGeneratedCss(newCss);
        onStyleChange(newCss);
        toast({
          title: 'Style Applied',
          description: 'Your new styles have been applied to the preview.',
        });
      } else {
        toast({
          title: 'Style Generation Failed',
          description: result.error || 'Could not generate styles from your prompt.',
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
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>AI Style Editor</CardTitle>
          <CardDescription>Use natural language to customize your resume's appearance.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder='e.g., "Make section titles blue"'
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleApplyStyle()}
            disabled={isLoading}
          />
          <Button onClick={handleApplyStyle} disabled={isLoading} className="w-full">
            {isLoading ? <Loader2 className="animate-spin" /> : <Wand2 />}
            Apply Style
          </Button>
        </CardContent>
      </Card>
      {generatedCss && (
        <Card>
          <CardHeader>
            <CardTitle>Applied Styles</CardTitle>
            <CardDescription>Review and manage the CSS applied by the AI.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-60 w-full rounded-md border bg-muted p-2">
              <pre className="text-xs whitespace-pre-wrap">
                <code>{generatedCss}</code>
              </pre>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
