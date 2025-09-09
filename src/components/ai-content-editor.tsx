'use client';

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from './ui/card';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { editContentWithAI } from '@/app/actions';
import { Loader2, Wand2, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { EditableContent } from '@/lib/types';
import { ScrollArea } from './ui/scroll-area';

interface AiContentEditorProps {
  selectedContent: EditableContent | null;
  onContentUpdate: (newValue: string) => void;
  onClear: () => void;
}

export default function AiContentEditor({ selectedContent, onContentUpdate, onClear }: AiContentEditorProps) {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Clear prompt when selected content changes
    setPrompt('');
  }, [selectedContent]);

  const handleEdit = async () => {
    if (!prompt || !selectedContent) return;
    setIsLoading(true);
    try {
      const result = await editContentWithAI(selectedContent.value, prompt);
      if (result.success && result.data) {
        onContentUpdate(result.data);
        toast({
          title: 'Content Updated',
          description: 'Your text has been revised by the AI.',
        });
      } else {
        toast({
          title: 'Editing Failed',
          description: result.error || 'Could not edit the content based on your prompt.',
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

  if (!selectedContent) {
    return (
       <Card>
        <CardHeader>
          <CardTitle>AI Content Editor</CardTitle>
          <CardDescription>Click the ✨ icon on a text block in the preview to edit it with AI.</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>AI Content Editor</CardTitle>
                <CardDescription>Revise the selected text with a prompt.</CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={onClear} className="h-7 w-7">
                <X className="h-4 w-4" />
            </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
            <p className="text-sm font-medium mb-2">Selected Text:</p>
            <ScrollArea className="h-32 w-full rounded-md border bg-muted p-2">
              <p className="text-sm whitespace-pre-wrap">
                {selectedContent.value}
              </p>
            </ScrollArea>
        </div>
         <Textarea
            placeholder='e.g., "Make this more professional"'
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleEdit())}
            disabled={isLoading}
            rows={3}
          />
      </CardContent>
      <CardFooter>
        <Button onClick={handleEdit} disabled={isLoading} className="w-full">
            {isLoading ? <Loader2 className="animate-spin" /> : <Wand2 />}
            Revise with AI
        </Button>
      </CardFooter>
    </Card>
  );
}
