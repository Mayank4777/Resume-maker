'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';
import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

interface StyleControlsProps {
  onStyleChange: (styles: {
    backgroundColor?: string;
    fontColor?: string;
    fontSize?: string;
    textAlign?: 'left' | 'center' | 'right';
  }) => void;
}

export default function StyleControls({ onStyleChange }: StyleControlsProps) {
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [fontColor, setFontColor] = useState('#000000');

  const handleBackgroundColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBackgroundColor(e.target.value);
    onStyleChange({ backgroundColor: e.target.value });
  };

  const handleFontColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFontColor(e.target.value);
    onStyleChange({ fontColor: e.target.value });
  };

  const handleFontSizeChange = (value: string) => {
    onStyleChange({ fontSize: value });
  };

  const handleTextAlignChange = (value: 'left' | 'center' | 'right') => {
    if (value) {
      onStyleChange({ textAlign: value });
    }
  };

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
          <Select defaultValue="12px" onValueChange={handleFontSizeChange}>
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
            defaultValue="left"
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
    </Card>
  );
}
