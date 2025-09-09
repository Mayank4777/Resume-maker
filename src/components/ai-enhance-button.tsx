'use client';

import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Sparkles, Loader2 } from 'lucide-react';
import { enhanceWithAI } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { FieldPath, FieldValues } from 'react-hook-form';

interface AiEnhanceButtonProps<T extends FieldValues> {
  fieldName: FieldPath<T>;
}

export default function AiEnhanceButton<T extends FieldValues>({ fieldName }: AiEnhanceButtonProps<T>) {
  const [isLoading, setIsLoading] = useState(false);
  const { getValues, setValue } = useFormContext<T>();
  const { toast } = useToast();

  const handleEnhance = async () => {
    setIsLoading(true);
    const currentValue = getValues(fieldName);

    if (typeof currentValue !== 'string' || !currentValue.trim()) {
      toast({
        title: 'Enhancement Failed',
        description: 'There is no content to enhance.',
        variant: 'destructive',
      });
      setIsLoading(false);
      return;
    }

    const result = await enhanceWithAI(currentValue);

    if (result.success && result.data) {
      setValue(fieldName, result.data as any, { shouldDirty: true, shouldValidate: true });
      toast({
        title: 'Content Enhanced',
        description: 'Your text has been improved by AI.',
      });
    } else {
      toast({
        title: 'Enhancement Failed',
        description: result.error || 'An unknown error occurred.',
        variant: 'destructive',
      });
    }

    setIsLoading(false);
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleEnhance}
            disabled={isLoading}
            className="absolute bottom-2 right-2 h-8 w-8 text-accent-foreground/60 hover:text-accent-foreground hover:bg-accent/30"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            <span className="sr-only">Enhance with AI</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Enhance with AI</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
