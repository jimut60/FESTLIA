import React from 'react';
import { Music, Activity, GraduationCap, Mic2, Palette, BrainCircuit } from 'lucide-react';
import { Event, TeamMember, ScheduleDay } from './types';

// REPLACE THIS URL WITH THE UPLOADED IMAGE URL
export const COLLEGE_IMAGE = "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2586&auto=format&fit=crop";

export const EVENTS: Event[] = [
  {
    id: '1',
    title: 'Ramp Walk',
    description: 'The signature freshers event. Walk the ramp with confidence and style.',
    icon: <GraduationCap className="w-6 h-6 text-neon-violet" />,
    category: 'Freshers',
    date: 'Day 1',
    time: '6:00 PM',
    rules: ['Theme: Retro Future', 'Max 2 minutes per walk', 'Solo participation'],
  },
  {
    id: '2',
    title: 'Medi-Quiz',
    description: 'Test your medical knowledge against the best minds in paramedical sciences.',
    icon: <BrainCircuit className="w-6 h-6 text-neon-cyan" />,
    category: 'Medical',
    date: 'Day 1',
    time: '11:00 AM',
    rules: ['Teams of 2', 'Buzzer round included', 'Negative marking applies'],
  },
  {
    id: '3',
    title: 'Group Dance',
    description: 'Sync your steps and set the stage on fire.',
    icon: <Activity className="w-6 h-6 text-neon-green" />,
    category: 'Cultural',
    date: 'Day 2',
    time: '5:00 PM',
    rules: ['Min 4, Max 10 members', 'Time limit: 5-7 mins', 'Props allowed'],
  },
  {
    id: '4',
    title: 'Poster Presentation',
    description: 'Showcase your research and creativity on recent medical advancements.',
    icon: <Palette className="w-6 h-6 text-neon-blue" />,
    category: 'Medical',
    date: 'Day 1',
    time: '2:00 PM',
    rules: ['Standard poster size', 'Explain to judges in 3 mins'],
  },
  {
    id: '5',
    title: 'Voice of Festlia',
    description: 'Solo singing competition for the melodious hearts.',
    icon: <Mic2 className="w-6 h-6 text-neon-violet" />,
    category: 'Cultural',
    date: 'Day 2',
    time: '10:00 AM',
    rules: ['Time limit: 4 mins', 'Karaoke allowed', 'One instrument accompaniment allowed'],
  },
  {
    id: '6',
    title: 'Band Night',
    description: 'Live performance by the college band followed by DJ Night.',
    icon: <Music className="w-6 h-6 text-neon-cyan" />,
    category: 'Cultural',
    date: 'Day 2',
    time: '8:00 PM',
    rules: ['Open to all', 'Enjoy responsibly'],
  },
];

export const SCHEDULE: ScheduleDay[] = [
  {
    day: 'Day 1',
    date: 'February 14, 2025',
    events: [
      { time: '10:00 AM', event: 'Inauguration Ceremony', location: 'Main Auditorium' },
      { time: '11:00 AM', event: 'Medi-Quiz (Prelims)', location: 'Lecture Hall 1' },
      { time: '02:00 PM', event: 'Poster Presentation', location: 'College Lobby' },
      { time: '05:00 PM', event: 'Freshers Introduction', location: 'Main Stage' },
      { time: '06:00 PM', event: 'Ramp Walk', location: 'Main Stage' },
    ]
  },
  {
    day: 'Day 2',
    date: 'February 15, 2025',
    events: [
      { time: '10:00 AM', event: 'Solo Singing & Dance', location: 'Main Stage' },
      { time: '02:00 PM', event: 'Drama & Skits', location: 'Auditorium' },
      { time: '05:00 PM', event: 'Group Dance Competition', location: 'Main Stage' },
      { time: '07:30 PM', event: 'Prize Distribution', location: 'Main Stage' },
      { time: '08:30 PM', event: 'DJ Night', location: 'Open Ground' },
    ]
  }
];

export const TEAM: TeamMember[] = [
  { id: '1', name: 'Dr. A. Sen', role: 'Faculty Coordinator', category: 'Faculty', image: 'https://picsum.photos/200/200?random=1' },
  { id: '2', name: 'Dr. R. Das', role: 'Dean of Students', category: 'Faculty', image: 'https://picsum.photos/200/200?random=2' },
  { id: '3', name: 'Rahul Roy', role: 'Student President', category: 'Student', image: 'https://picsum.photos/200/200?random=3' },
  { id: '4', name: 'Priya M.', role: 'Cultural Secretary', category: 'Student', image: 'https://picsum.photos/200/200?random=4' },
];

export const FEST_DATE = new Date('2025-02-14T10:00:00');