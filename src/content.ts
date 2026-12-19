/**
 * Everything the page says about you lives here. Edit this file to change the
 * text, skills, projects, timeline, services and links.
 */
import type { LucideIcon } from 'lucide-react';
import {
  Atom, Binary, Blocks, Box, Braces, CircuitBoard, Code, Cog, Cpu, Droplets, Flame, FlaskConical, Gauge, Hammer, Layers,
  Mountain, PenTool, Search, Sparkles, Wind, Workflow, Wrench, Zap,
} from 'lucide-react';

export const profile = {
  name: 'Sandesh Khatiwada',
  roles: ['Prototyping & Systems Developer', 'Aparajit Works'],
  tagline: ['Every pixel has a purpose.', 'Every creation leaves a mark.'],
  intro: 'I help transform concepts into working systems through hands-on prototyping, experimentation and testing.',
  email: 'sandesh@aparajitworks.com',
  /** The portrait in About. Its moving eyes are traced over this picture in components/Portrait.tsx. */
  photo: './portrait.webp',
};

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export type Social = 'GitHub' | 'LinkedIn' | 'WhatsApp' | 'Facebook' | 'Instagram';

/** A link with an empty address is left off the page. */
export const socials: { name: Social; href: string }[] = [
  { name: 'GitHub', href: '' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/sandesh-khatiwada-98aab6267/' },
  { name: 'WhatsApp', href: 'https://wa.me/9779818650143?text=Hi%2C%20how%20may%20I%20help%20you%3F' },
  { name: 'Facebook', href: 'https://www.facebook.com/sandesh.khatiwada.351' },
  { name: 'Instagram', href: 'https://www.instagram.com/sandesh_khatiwda/' },
];

export const about = {
  paragraphs: [
    'I bring a hands-on, determined approach to engineering. I embrace challenging practical work, contribute to hardware development and help transform concepts into working systems through experimentation and testing.',
    'I am a prototyping and systems developer at Aparajit Works and an electronics engineering undergraduate. I also build the software side, from embedded code to web interfaces like this one.',
  ],
  philosophy: 'Even in the darkest shadow, creativity never dies.',
  /** Label, value, and an optional link for the value. */
  facts: [
    ['Role', 'Prototyping & Systems Developer'],
    ['Team', 'Aparajit Works, Nepal', 'https://aparajitworks.com/'],
    ['Studying', 'Electronics engineering'],
  ] as [string, string, string?][],
};

export interface Nature {
  kanji: string;
  style: string;
  field: string;
  icon: LucideIcon;
  skills: { name: string; icon: LucideIcon }[];
}

export const natures: Nature[] = [
  {
    kanji: '土', style: 'Earth style', field: 'Hardware', icon: Mountain,
    skills: [
      { name: 'Hardware assembly', icon: Wrench },
      { name: 'Hardware troubleshooting', icon: Search },
      { name: 'Hands-on prototyping', icon: Hammer },
      { name: 'Prototype testing', icon: Gauge },
    ],
  },
  {
    kanji: '風', style: 'Wind style', field: 'Engineering practice', icon: Wind,
    skills: [
      { name: 'Practical engineering', icon: Cog },
      { name: 'System implementation', icon: Workflow },
      { name: 'Technical experimentation', icon: FlaskConical },
      { name: 'Challenging technical builds', icon: Blocks },
    ],
  },
  {
    kanji: '雷', style: 'Lightning style', field: 'Electronics', icon: Zap,
    skills: [
      { name: 'Embedded systems', icon: Cpu },
      { name: 'Digital design', icon: Binary },
      { name: 'PCB development', icon: CircuitBoard },
    ],
  },
  {
    kanji: '火', style: 'Fire style', field: 'Frontend development', icon: Flame,
    skills: [
      { name: 'React', icon: Atom },
      { name: 'Tailwind CSS', icon: Layers },
      { name: 'Framer Motion', icon: Sparkles },
    ],
  },
  {
    kanji: '水', style: 'Water style', field: 'Programming', icon: Droplets,
    skills: [
      { name: 'TypeScript', icon: Code },
      { name: 'JavaScript', icon: Braces },
      { name: 'WebGL', icon: Box },
    ],
  },
];

export interface Project {
  name: string;
  description: string;
  stack: string[];
  image: string;
  imageAlt: string;
  demo?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    name: "The Reaper's Seal",
    description: 'The site you are in. Its opening is the Infinite Tsukuyomi: the red moon, the smoke and the flames are a shader, and the God Tree is painted in code when the page loads.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    image: './work/reaper.webp',
    imageAlt: 'The opening of this site: a red moon marked with a rippled eye, between the branches of a great tree',
    demo: '#home',
  },
];

export const journey = [
  {
    date: 'Foundation',
    title: 'Hardware and software, together',
    text: 'Built a growing foundation in both domains, with a focus on embedded systems, digital design and PCB development.',
  },
  {
    date: 'Present',
    title: 'Electronics engineering undergraduate',
    text: 'Studying how systems work from the circuit up, and building interfaces alongside it.',
  },
  {
    date: 'Present',
    title: 'Prototyping & Systems Developer, Aparajit Works',
    text: 'Contributing to hardware development: assembling, testing and troubleshooting prototypes until a concept becomes a working system.',
  },
  {
    date: 'Next',
    title: 'Open to collaboration',
    text: 'Looking for hands-on work and meaningful technology projects to contribute to.',
  },
];

export const services: { kanji: string; title: string; text: string; icon: LucideIcon }[] = [
  { kanji: '造', title: 'Hardware Prototyping', text: 'Concepts assembled, tested and troubleshot into working systems.', icon: Wrench },
  { kanji: '電', title: 'Embedded Systems', text: 'Software written for the specific hardware it runs on.', icon: Cpu },
  { kanji: '基', title: 'PCB Development', text: 'Circuits laid out as boards that can be made and assembled.', icon: CircuitBoard },
  { kanji: '計', title: 'Digital Design', text: 'Logic built up from gates, registers and clocks.', icon: Binary },
  { kanji: '作', title: 'Frontend Engineering', text: 'Fast, accessible interfaces in React and TypeScript.', icon: Code },
  { kanji: '創', title: 'Creative Development', text: 'Motion and shaders that give a site its own character.', icon: PenTool },
];
