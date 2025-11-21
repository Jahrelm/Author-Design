export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface SkillData {
  subject: string;
  A: number;
  fullMark: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum NavigationState {
  HOME = 'home',
  ABOUT = 'about',
  PORTFOLIO = 'portfolio',
  CONTACT = 'contact'
}