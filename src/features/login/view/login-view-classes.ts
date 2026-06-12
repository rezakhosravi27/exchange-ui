// src/views/login-view-classes.ts
import { cva } from 'class-variance-authority';

export const layoutClasses = {
  container: cva(
    'min-h-screen bg-gradient-to-br from-slate-800 via-teal-700 to-cyan-600 flex items-center justify-center p-4',
  ),
  grid: cva('w-'),
};

export const sidebarClasses = {
  wrapper: cva(
    'bg-gradient-to-b from-teal-700 to-teal-800 rounded-2xl text-white px-6 py-8 shadow-2xl w-full',
  ),
  list: cva('space-y-4'),
  item: cva(
    'flex items-center gap-3 text-right hover:bg-teal-600 transition-all px-4 py-2 rounded-lg cursor-pointer',
  ),
  icon: cva('text-xl'),
  text: cva('text-sm font-medium'),
  footer: cva('text-xs text-lime-300 pt-10 text-center'),
};
