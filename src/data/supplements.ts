import type { SupplementDef } from '../types';

export const SUPPLEMENTS: SupplementDef[] = [
  {
    key: 'vitD',
    name: 'Vitamin D3',
    dose: '2000 IU',
    timing: 'With Meal 1 (12:00 PM)',
    frequency: 'daily',
    color: '#f5c542',
  },
  {
    key: 'omega3',
    name: 'Omega-3 (Tata 1mg, 7X)',
    dose: 'Half dose (~1200mg combined EPA+DHA)',
    timing: 'With Meal 1 (12:00 PM)',
    frequency: 'daily',
    color: '#5cc8ff',
  },
  {
    key: 'magnesium',
    name: 'Magnesium (MagnextD)',
    dose: '1 dose',
    timing: 'With Meal 2 (10:00 PM) — aids sleep',
    frequency: 'daily',
    color: '#9d7bff',
  },
  {
    key: 'b12',
    name: 'Vitamin B12',
    dose: '1500 mcg',
    timing: 'With Meal 1 — Mon / Wed / Fri / Sat',
    frequency: '3-4x/week',
    color: '#ff7b7b',
  },
  {
    key: 'creatine',
    name: 'Creatine (Wellcore)',
    dose: '1 sachet',
    timing: 'Post-workout, with evening shake',
    frequency: 'daily',
    color: '#7bffb0',
  },
  {
    key: 'protein',
    name: 'Protein Shake (SuperYou)',
    dose: '1 scoop, in black coffee',
    timing: 'With Meal 1 (12:00 PM) — coffee here, not at night',
    frequency: 'daily',
    color: '#ffa94d',
  },
];
