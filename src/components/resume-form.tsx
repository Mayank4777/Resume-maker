'use client';

import { useEffect, useState } from 'react';
import { useForm, useFieldArray, FormProvider } from 'react-hook-form';
import type { ResumeData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { PlusCircle, Trash2, User, Briefcase, GraduationCap, Lightbulb, FolderKanban, Upload, Trophy, Star } from 'lucide-react';
import AiEnhanceButton from '@/components/ai-enhance-button';
import { useToast } from '@/hooks/use-toast';

interface ResumeFormProps {
  initialData: ResumeData;
  onUpdate: (data: ResumeData) => void;
}

export default function ResumeForm({ initialData, onUpdate }: ResumeFormProps) {
  const formMethods = useForm<ResumeData>({
    defaultValues: initialData,
  });
  const { register, control, watch, setValue } = formMethods;

  const { toast } = useToast();
  const [openAccordionItems, setOpenAccordionItems] = useState(['item-1']);

  const {
    fields: experienceFields,
    append: appendExperience,
    remove: removeExperience,
  } = useFieldArray({ control, name: 'experience' });
  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({ control, name: 'education' });
  const {
    fields: projectFields,
    append: appendProject,
    remove: removeProject,
  } = useFieldArray({ control, name: 'projects' });
  const {
    fields: skillFields,
    append: appendSkill,
    remove: removeSkill,
  } = useFieldArray({ control, name: 'skills' });
    const {
    fields: achievementFields,
    append: appendAchievement,
    remove: removeAchievement,
  } = useFieldArray({ control, name: 'achievements' });
  const {
    fields: customSectionFields,
    append: appendCustomSection,
    remove: removeCustomSection,
  } = useFieldArray({ control, name: 'customSections' });


  useEffect(() => {
    const subscription = watch((value) => {
      onUpdate(value as ResumeData);
    });
    return () => subscription.unsubscribe();
  }, [watch, onUpdate]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setValue('personalInfo.photoUrl', reader.result as string, { shouldDirty: true });
      };
      reader.readAsDataURL(file);
    }
     e.target.value = ''; // Reset input to allow re-uploading the same file
  };

  return (
    <FormProvider {...formMethods}>
      <form onSubmit={(e) => e.preventDefault()}>
        <Accordion type="multiple" value={openAccordionItems} onValueChange={setOpenAccordionItems} className="w-full space-y-4">
          <AccordionItem value="item-1">
            <AccordionTrigger className="font-headline text-lg text-primary flex items-center gap-2"><User className="h-5 w-5"/> Personal Information</AccordionTrigger>
            <AccordionContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-1">
                <div><Label htmlFor="name">Full Name</Label><Input id="name" {...register('personalInfo.name')} /></div>
                <div><Label htmlFor="email">Email</Label><Input id="email" type="email" {...register('personalInfo.email')} /></div>
                <div><Label htmlFor="phone">Phone</Label><Input id="phone" {...register('personalInfo.phone')} /></div>
                <div><Label htmlFor="address">Address</Label><Input id="address" {...register('personalInfo.address')} /></div>
                <div><Label htmlFor="linkedin">LinkedIn</Label><Input id="linkedin" {...register('personalInfo.linkedin')} /></div>
                <div><Label htmlFor="website">Website</Label><Input id="website" {...register('personalInfo.website')} /></div>
                 <div className="sm:col-span-2">
                  <Label htmlFor="photo">Photo</Label>
                  <div className="flex items-center gap-4 mt-1">
                    <Input id="photo-upload" type="file" className="hidden" onChange={handlePhotoUpload} accept="image/*" />
                    <Button type="button" onClick={() => document.getElementById('photo-upload')?.click()}>
                      <Upload className="mr-2 h-4 w-4"/> Upload Photo
                    </Button>
                     {watch('personalInfo.photoUrl') && <img src={watch('personalInfo.photoUrl')} alt="Preview" className="h-16 w-16 rounded-full object-cover"/>}
                  </div>
                </div>
                <div className="sm:col-span-2 relative">
                  <div className="flex justify-between items-center mb-1">
                    <Label htmlFor="summary">Summary</Label>
                  </div>
                  <Textarea id="summary" {...register('personalInfo.summary')} rows={4} className="pr-12"/>
                  <AiEnhanceButton fieldName="personalInfo.summary" />
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className="font-headline text-lg text-primary flex items-center gap-2"><Briefcase className="h-5 w-5"/> Work Experience</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 p-1">
                {experienceFields.map((field, index) => (
                  <Card key={field.id} className="bg-secondary/20">
                    <CardHeader className="flex flex-row items-center justify-between py-4">
                      <CardTitle className="text-base font-medium">Experience {index + 1}</CardTitle>
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeExperience(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div><Label>Company</Label><Input {...register(`experience.${index}.company`)} /></div>
                        <div><Label>Role</Label><Input {...register(`experience.${index}.role`)} /></div>
                        <div><Label>Start Date</Label><Input {...register(`experience.${index}.startDate`)} /></div>
                        <div><Label>End Date</Label><Input {...register(`experience.${index}.endDate`)} /></div>
                      </div>
                      <div className="relative"><Label>Description</Label><Textarea {...register(`experience.${index}.description`)} rows={5} className="pr-12"/><AiEnhanceButton fieldName={`experience.${index}.description`} /></div>
                    </CardContent>
                  </Card>
                ))}
                <Button type="button" variant="outline" onClick={() => appendExperience({ id: crypto.randomUUID(), company: '', role: '', startDate: '', endDate: '', description: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Experience</Button>
              </div>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-3">
            <AccordionTrigger className="font-headline text-lg text-primary flex items-center gap-2"><GraduationCap className="h-5 w-5"/> Education</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 p-1">
                {educationFields.map((field, index) => (
                  <Card key={field.id} className="bg-secondary/20">
                     <CardHeader className="flex flex-row items-center justify-between py-4">
                      <CardTitle className="text-base font-medium">Education {index + 1}</CardTitle>
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeEducation(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div><Label>Institution</Label><Input {...register(`education.${index}.institution`)} /></div>
                      <div><Label>Degree</Label><Input {...register(`education.${index}.degree`)} /></div>
                      <div><Label>Start Date</Label><Input {...register(`education.${index}.startDate`)} /></div>
                      <div><Label>End Date</Label><Input {...register(`education.${index}.endDate`)} /></div>
                      <div className="sm:col-span-2"><Label>GPA</Label><Input {...register(`education.${index}.gpa`)} /></div>
                    </CardContent>
                  </Card>
                ))}
                <Button type="button" variant="outline" onClick={() => appendEducation({ id: crypto.randomUUID(), institution: '', degree: '', startDate: '', endDate: '', gpa: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Education</Button>
              </div>
            </AccordionContent>
          </AccordionItem>
           <AccordionItem value="item-6">
            <AccordionTrigger className="font-headline text-lg text-primary flex items-center gap-2"><Trophy className="h-5 w-5"/> Achievements</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 p-1">
                 <div className="grid grid-cols-1 gap-2">
                    {achievementFields.map((field, index) => (
                      <div key={field.id} className="flex items-center gap-2">
                        <Input {...register(`achievements.${index}.value` as const)} placeholder="e.g., Employee of the Month" />
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeAchievement(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                      </div>
                    ))}
                  </div>
                <Button type="button" variant="outline" onClick={() => appendAchievement({ id: crypto.randomUUID(), value: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Achievement</Button>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger className="font-headline text-lg text-primary flex items-center gap-2"><Lightbulb className="h-5 w-5"/> Skills</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 p-1">
                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                    {skillFields.map((field, index) => (
                      <div key={field.id} className="flex items-center gap-2">
                        <Input {...register(`skills.${index}.value` as const)} />
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeSkill(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                      </div>
                    ))}
                  </div>
                <Button type="button" variant="outline" onClick={() => appendSkill({ id: crypto.randomUUID(), value: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Skill</Button>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5">
            <AccordionTrigger className="font-headline text-lg text-primary flex items-center gap-2"><FolderKanban className="h-5 w-5"/> Projects</AccordionTrigger>
            <AccordionContent>
               <div className="space-y-4 p-1">
                {projectFields.map((field, index) => (
                  <Card key={field.id} className="bg-secondary/20">
                     <CardHeader className="flex flex-row items-center justify-between py-4">
                      <CardTitle className="text-base font-medium">Project {index + 1}</CardTitle>
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeProject(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div><Label>Name</Label><Input {...register(`projects.${index}.name`)} /></div>
                        <div><Label>URL</Label><Input {...register(`projects.${index}.url`)} /></div>
                      </div>
                      <div className="relative"><Label>Description</Label><Textarea {...register(`projects.${index}.description`)} rows={3} className="pr-12"/><AiEnhanceButton fieldName={`projects.${index}.description`} /></div>
                    </CardContent>
                  </Card>
                ))}
                <Button type="button" variant="outline" onClick={() => appendProject({ id: crypto.randomUUID(), name: '', description: '', url: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Project</Button>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-7">
            <AccordionTrigger className="font-headline text-lg text-primary flex items-center gap-2"><Star className="h-5 w-5"/> Custom Sections</AccordionTrigger>
            <AccordionContent>
               <div className="space-y-4 p-1">
                {customSectionFields.map((field, index) => (
                  <Card key={field.id} className="bg-secondary/20">
                     <CardHeader className="flex flex-row items-center justify-between py-4">
                      <CardTitle className="text-base font-medium">Custom Section {index + 1}</CardTitle>
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeCustomSection(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div><Label>Title</Label><Input {...register(`customSections.${index}.title`)} placeholder="e.g., Certifications"/></div>
                      <div className="relative"><Label>Content</Label><Textarea {...register(`customSections.${index}.content`)} rows={5} className="pr-12" placeholder="Enter content here. You can use bullet points (e.g., - My Point)."/><AiEnhanceButton fieldName={`customSections.${index}.content`} /></div>
                    </CardContent>
                  </Card>
                ))}
                <Button type="button" variant="outline" onClick={() => appendCustomSection({ id: crypto.randomUUID(), title: '', content: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Custom Section</Button>
              </div>
            </AccordionContent>
          </AccordionItem>

        </Accordion>
      </form>
    </FormProvider>
  );
}
