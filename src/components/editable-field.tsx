'use client';

import { cn } from '@/lib/utils';
import React, { useState } from 'react';
import Image from 'next/image';
import ImageCropper from './image-cropper';
import { Button } from './ui/button';
import { Wand2 } from 'lucide-react';

interface EditableFieldProps {
  value: string;
  onSave: (value: string) => void;
  onAiEdit?: () => void;
  isPreview?: boolean;
  className?: string;
  isTextarea?: boolean;
}

export function EditableField({ value, onSave, onAiEdit, isPreview, className, isTextarea }: EditableFieldProps) {
  const [isHovering, setIsHovering] = useState(false);
  
  if (!isPreview) {
    return <span className={className}>{value}</span>;
  }

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const newValue = e.currentTarget.innerText;
    if (newValue !== value) {
      onSave(newValue);
    }
  };
  
  const Tag = isTextarea ? 'div' : 'span';

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <Tag
        contentEditable={true}
        suppressContentEditableWarning={true}
        onBlur={handleBlur}
        className={cn(
          "outline-none focus:bg-primary/10 focus:shadow-inner rounded-sm px-1 -mx-1 focus-ring",
          className
        )}
        style={{ whiteSpace: isTextarea ? 'pre-wrap' : 'normal' }}
      >
        {value}
      </Tag>
       {isHovering && onAiEdit && (
        <Button
          size="icon"
          variant="ghost"
          className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-primary/80 text-primary-foreground hover:bg-primary"
          onClick={onAiEdit}
        >
          <Wand2 className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}


interface EditableListProps {
  value: string; // The string with newline-separated items
  onSave: (value: string) => void;
  onAiEdit?: () => void;
  isPreview?: boolean;
  className?: string;
}

export function EditableList({ value, onSave, onAiEdit, isPreview, className }: EditableListProps) {
    const [isHovering, setIsHovering] = useState(false);

  if (!isPreview) {
    return (
      <ul className={className}>
        {value.split('\n').map((line, i) => line.trim() ? <li key={i}>{line.replace(/^- /, '')}</li> : null)}
      </ul>
    );
  }

  const handleBlur = (e: React.FocusEvent<HTMLUListElement>) => {
    const listItems = Array.from(e.currentTarget.querySelectorAll('li'));
    const newValue = listItems.map(li => li.innerText).join('\n');
    if (newValue !== value) {
      onSave(newValue);
    }
  };

  return (
     <div 
      className="relative"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <ul
        contentEditable={true}
        suppressContentEditableWarning={true}
        onBlur={handleBlur}
        className={cn("outline-none focus:bg-primary/10 focus:shadow-inner rounded-sm p-1 -m-1 focus-ring", className)}
      >
        {value.split('\n').map((line, i) => line.trim() ? <li key={i} className="outline-none">{line.replace(/^- /, '')}</li> : null)}
      </ul>
      {isHovering && onAiEdit && (
        <Button
          size="icon"
          variant="ghost"
          className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-primary/80 text-primary-foreground hover:bg-primary"
          onClick={onAiEdit}
        >
          <Wand2 className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}


interface EditableImageProps {
  src: string | null | undefined;
  alt: string;
  onSave: (value: string) => void;
  isPreview?: boolean;
  width: number;
  height: number;
  className?: string;
}

export function EditableImage({ src, alt, onSave, isPreview, width, height, className }: EditableImageProps) {
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [imageToCrop, setImageToCrop] = useState<string | null>(null);

  if (!src) return null;

  if (!isPreview) {
    return (
       <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        data-ai-hint="profile photo"
      />
    )
  }
  
  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageToCrop(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCropSave = (croppedImage: string) => {
    onSave(croppedImage);
    setImageToCrop(null);
  };

  return (
    <>
      <div className="relative group">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={cn(className, "cursor-pointer transition-opacity group-hover:opacity-75 focus-ring")}
          onClick={handleImageClick}
          data-ai-hint="profile photo"
        />
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-full">
          Click to edit
        </div>
      </div>
       {imageToCrop && (
        <ImageCropper
          imgSrc={imageToCrop}
          onSave={handleCropSave}
          onCancel={() => setImageToCrop(null)}
        />
      )}
    </>
  );
}
