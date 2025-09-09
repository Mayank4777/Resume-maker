'use client';

import { z } from 'zod';

export const PersonalInfoSchema = z.object({
  name: z.string(),
  email: z.string(),
  phone: z.string(),
  address: z.string(),
  linkedin: z.string(),
  website: z.string(),
  summary: z.string(),
  photoUrl: z.string().nullable().optional(),
  role: z.string().optional(),
});
export type PersonalInfo = z.infer<typeof PersonalInfoSchema>;


export const EducationSchema = z.object({
  id: z.string(),
  institution: z.string(),
  degree: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  gpa: z.string(),
});
export type Education = z.infer<typeof EducationSchema>;


export const ExperienceSchema = z.object({
  id: z.string(),
  company: z.string(),
  role: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  description: z.string(),
});
export type Experience = z.infer<typeof ExperienceSchema>;


export const ProjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  url: z.string(),
});
export type Project = z.infer<typeof ProjectSchema>;

export const SkillSchema = z.object({
    id: z.string(),
    value: z.string(),
});
export type Skill = z.infer<typeof SkillSchema>;

export const AchievementSchema = z.object({
  id: z.string(),
  value: z.string().describe('A specific achievement or award.'),
});
export type Achievement = z.infer<typeof AchievementSchema>;

export const CustomSectionSchema = z.object({
  id: z.string(),
  title: z.string().describe('The title of the custom section.'),
  content: z.string().describe('The content of the custom section, can be a list.'),
});
export type CustomSection = z.infer<typeof CustomSectionSchema>;

export const ResumeDataSchema = z.object({
  personalInfo: PersonalInfoSchema,
  education: z.array(EducationSchema),
  experience: z.array(ExperienceSchema),
  skills: z.array(SkillSchema),
  projects: z.array(ProjectSchema),
  achievements: z.array(AchievementSchema),
  customSections: z.array(CustomSectionSchema).optional(),
});
export type ResumeData = z.infer<typeof ResumeDataSchema>;


export type Template = 'modern' | 'classic' | 'creative';

export interface EditableContent {
  path: string;
  value: string;
}
