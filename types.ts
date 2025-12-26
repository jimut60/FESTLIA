import { ReactNode } from 'react';

export interface Event {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  category: 'Cultural' | 'Medical' | 'Freshers';
  date: string;
  time: string;
  rules: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  category: 'Faculty' | 'Student' | 'Committee';
}

export interface ScheduleItem {
  time: string;
  event: string;
  location: string;
}

export interface ScheduleDay {
  day: string;
  date: string;
  events: ScheduleItem[];
}

export interface NavItem {
  label: string;
  to: string; // Hash link or route
  isRoute?: boolean; // true if it's a separate page like /register
}