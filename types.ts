export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface MaterialData {
  name: string;
  cost: number;
  unit: string;
}

export interface TeamMember {
  name: string;
  role: string;
}

export enum SectionId {
  HOME = 'home',
  ABOUT = 'about',
  PROCESS = 'process',
  DATA = 'data',
  COMMUNITY = 'community',
  OPEN_SOURCE = 'opensource',
  CHAT = 'chat'
}