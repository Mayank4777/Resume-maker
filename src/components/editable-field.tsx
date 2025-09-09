'use client';

import { cn } from '@/lib/utils';
import React, { useState, useRef, useEffect } from 'react';

interface EditableFieldProps {
  value: string;
  onSave: (value: string) => void;
  isPreview?: boolean;
  className?: string;
  isTextarea?: boolean;
}

export function EditableField({ value, onSave, isPreview, className, isTextarea }: EditableFieldProps) {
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
    <Tag
      contentEditable={true}
      suppressContentEditableWarning={true}
      onBlur={handleBlur}
      className={cn(
        "outline-none focus:bg-primary/10 focus:shadow-inner rounded-sm px-1 -mx-1",
        className
      )}
      style={{ whiteSpace: isTextarea ? 'pre-wrap' : 'normal' }}
    >
      {value}
    </Tag>
  );
}


interface EditableListProps {
  value: string; // The string with newline-separated items
  onSave: (value: string) => void;
  isPreview?: boolean;
  className?: string;
}

export function EditableList({ value, onSave, isPreview, className }: EditableListProps) {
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
    <ul
      contentEditable={true}
      suppressContentEditableWarning={true}
      onBlur={handleBlur}
      className={cn("outline-none focus:bg-primary/10 focus:shadow-inner rounded-sm p-1 -m-1", className)}
    >
      {value.split('\n').map((line, i) => line.trim() ? <li key={i} className="outline-none">{line.replace(/^- /, '')}</li> : null)}
    </ul>
  );
}
