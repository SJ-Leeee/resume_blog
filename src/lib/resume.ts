import { parse } from 'yaml';
import raw from '@/data/resume.yaml?raw';

interface Item { points?: string[] }
export interface Resume {
  name: string; role: string; headline: string; intro: string; highlights: string[];
  contact: { email: string; github?: string; blog?: string };
  projects: (Item & { name: string; slug?: string; period: string; team?: string; role?: string })[];
  experience: (Item & { org: string; role: string; period: string })[];
  activities: (Item & { org: string; period: string })[];
  education: { school: string; major: string; period: string }[];
  certificates: { name: string; issuer: string; date: string }[];
  skills: { group: string; items: string[] }[];
}
export const resume = parse(raw) as Resume;
