#!/usr/bin/env node
/**
 * Generates a single .ics file containing every recurring reminder from the
 * Obesity Code coaching plan (meals, supplements, workouts, weekly fast).
 *
 * Import this ONCE into iOS Calendar (not "subscribe" — a real import) so
 * that reminders fire as native iOS notifications and show up on the
 * Calendar Home Screen widget. All alerts are silent DISPLAY alarms
 * (banner notification only, no sound) fired 10 minutes before each event.
 *
 * Run with: node scripts/generate-ics.mjs
 * Output:   obesity-code-schedule.ics (import this file on your iPhone)
 */

import { writeFileSync } from 'fs';

// ---- Config -----------------------------------------------------------
const START_DATE = '20260713'; // first Monday from "today" (yyyymmdd) - adjust as needed
const ALERT_MINUTES_BEFORE = 10;
const TZID = 'Asia/Kolkata';

// BYDAY codes: MO TU WE TH FR SA SU
const EVERY_DAY = 'MO,TU,WE,TH,FR,SA,SU';
const MON_WED_FRI = 'MO,WE,FR';
const MON_TO_SAT = 'MO,TU,WE,TH,FR,SA';

/**
 * @typedef {Object} EventDef
 * @property {string} title
 * @property {string} time  "HH:MM" 24h
 * @property {number} durationMin
 * @property {string} byDay  RRULE BYDAY value
 * @property {string} [description]
 */

/** @type {EventDef[]} */
const EVENTS = [
  // --- Meals (Mon-Sat) ---
  {
    title: 'Meal 1 — Lunch + Protein Shake',
    time: '12:00',
    durationMin: 30,
    byDay: MON_TO_SAT,
    description: 'Salad, curd/chaas, lunch, then protein shake with coffee — all in one sitting.',
  },
  {
    title: 'Meal 2 — Dinner + Oats',
    time: '22:00',
    durationMin: 30,
    byDay: MON_TO_SAT,
    description: 'Dinner + oats/chilla + fruit + nuts. Last bite of the day — stay upright 20-30 min after.',
  },

  // --- Supplements ---
  {
    title: 'Supplements — Vit D3 + Omega-3',
    time: '12:00',
    durationMin: 5,
    byDay: MON_TO_SAT,
    description: 'Take with Meal 1 (fat-soluble — absorbs better with food).',
  },
  {
    title: 'Supplements — Magnesium',
    time: '22:00',
    durationMin: 5,
    byDay: MON_TO_SAT,
    description: 'Take with Meal 2 — helps sleep quality and muscle cramps.',
  },
  {
    title: 'Supplement — Vitamin B12',
    time: '12:00',
    durationMin: 5,
    byDay: 'MO,WE,FR,SA',
    description: '1500 mcg, 3-4x/week with Meal 1.',
  },
  {
    title: 'Creatine (post-workout)',
    time: '21:00',
    durationMin: 5,
    byDay: MON_TO_SAT,
    description: '1 sachet, post-workout, before dinner.',
  },

  // --- Workouts ---
  {
    title: 'Gym — Full Body (fasted)',
    time: '11:00',
    durationMin: 60,
    byDay: MON_WED_FRI,
    description: 'Fasted training — before Meal 1.',
  },
  {
    title: 'Badminton',
    time: '19:00',
    durationMin: 90,
    byDay: MON_TO_SAT,
    description: 'Fixed 7:00–8:30 PM, fasted.',
  },

  // --- Sunday fast + cheat meal ---
  {
    title: '24hr Fast begins',
    time: '22:00',
    durationMin: 15,
    byDay: 'SA',
    description: 'Fast starts from Saturday dinner. Water, black coffee, tea only until Sunday evening.',
  },
  {
    title: 'Cheat Meal — break the fast',
    time: '19:00',
    durationMin: 60,
    byDay: 'SU',
    description: 'Family meal out. Start with lighter items first, enjoy fully.',
  },
];

// ---- ICS generation -----------------------------------------------------

const pad = (n) => String(n).padStart(2, '0');

function dtStamp() {
  const d = new Date();
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

function buildEvent(ev, index) {
  const [h, m] = ev.time.split(':').map(Number);
  const uid = `obesity-code-${index}-${ev.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}@tracker.local`;

  const dtStart = `${START_DATE}T${pad(h)}${pad(m)}00`;
  const endTotalMin = h * 60 + m + ev.durationMin;
  const endH = Math.floor(endTotalMin / 60) % 24;
  const endM = endTotalMin % 60;
  const dtEnd = `${START_DATE}T${pad(endH)}${pad(endM)}00`;

  const lines = [
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp()}`,
    `DTSTART;TZID=${TZID}:${dtStart}`,
    `DTEND;TZID=${TZID}:${dtEnd}`,
    `RRULE:FREQ=WEEKLY;BYDAY=${ev.byDay}`,
    `SUMMARY:${escapeText(ev.title)}`,
  ];
  if (ev.description) {
    lines.push(`DESCRIPTION:${escapeText(ev.description)}`);
  }
  lines.push(
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeText(ev.title)}`,
    `TRIGGER:-PT${ALERT_MINUTES_BEFORE}M`,
    'END:VALARM',
    'END:VEVENT'
  );
  return lines.join('\r\n');
}

function escapeText(text) {
  return text.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

function buildIcs() {
  const header = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Obesity Code Tracker//Personal Schedule//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Obesity Code Plan',
    'X-WR-TIMEZONE:' + TZID,
  ].join('\r\n');

  const events = EVENTS.map(buildEvent).join('\r\n');
  const footer = 'END:VCALENDAR';

  return [header, events, footer].join('\r\n') + '\r\n';
}

const ics = buildIcs();
const outPath = new URL('../calendar/obesity-code-schedule.ics', import.meta.url);
writeFileSync(outPath, ics, 'utf-8');
console.log(`Generated ${outPath.pathname} with ${EVENTS.length} recurring events.`);
