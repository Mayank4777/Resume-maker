'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';
import { AlignLeft, AlignCenter, AlignRight, Undo2 } from 'lucide-react';
import { Button } from './ui/button';

interface StyleControlsProps {
  onStyleChange: (styles: {
    backgroundColor?: string;
    fontColor?: string;
    fontSize?: string;
    textAlign?: 'left' | 'center' | 'right';
  }) => void;
  onReset: () => void;
}

export default function StyleControls({ onStyleChange, onReset }: StyleControlsProps) {
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [fontColor, setFontColor] = useState('#000000');
  const [fontSize, setFontSize] = useState('12px');
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right'>('left');

  const handleBackgroundColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBackgroundColor(e.target.value);
    onStyleChange({ backgroundColor: e.target.value });
  };

  const handleFontColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFontColor(e.target.value);
    onStyleChange({ fontColor: e.target.value });
  };

  const handleFontSizeChange = (value: string) => {
    setFontSize(value);
    onStyleChange({ fontSize: value });
  };

  const handleTextAlignChange = (value: 'left' | 'center' | 'right') => {
    if (value) {
      setTextAlign(value);
      onStyleChange({ textAlign: value });
    }
  };

  const handleReset = () => {
    setBackgroundColor('#ffffff');
    setFontColor('#000000');
    setFontSize('12px');
    setTextAlign('left');
    onReset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Style Controls</CardTitle>
        <CardDescription>Customize the look and feel of your resume.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <Label htmlFor="bg-color">Background Color</Label>
          <div className="relative">
            <Input
              id="bg-color"
              type="color"
              value={backgroundColor}
              onChange={handleBackgroundColorChange}
              className="w-16 h-8 p-0 border-none cursor-pointer"
            />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="font-color">Font Color</Label>
          <div className="relative">
            <Input
              id="font-color"
              type="color"
              value={fontColor}
              onChange={handleFontColorChange}
              className="w-16 h-8 p-0 border-none cursor-pointer"
            />
          </div>
        </div>
        <div>
          <Label htmlFor="font-size">Font Size</Label>
          <Select value={fontSize} onValueChange={handleFontSizeChange}>
            <SelectTrigger id="font-size">
              <SelectValue placeholder="Select size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10px">Small</SelectItem>
              <SelectItem value="12px">Medium</SelectItem>
              <SelectItem value="14px">Large</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Section Alignment</Label>
          <ToggleGroup
            type="single"
            value={textAlign}
            onValueChange={handleTextAlignChange}
            className="w-full justify-start mt-2"
          >
            <ToggleGroupItem value="left" aria-label="Align left">
              <AlignLeft className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="center" aria-label="Align center">
              <AlignCenter className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="Align right">
              <AlignRight className="h-4 w-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" onClick={handleReset} className="w-full">
            <Undo2 className="mr-2 h-4 w-4" /> Reset Styles
        </Button>
      </CardFooter>
    </Card>
  );
}
