# Obesity Code — Calendar Reminders

`obesity-code-schedule.ics` contains every recurring reminder from the
coaching plan: meals, supplements, workouts, and the weekly 24hr fast /
cheat meal cycle. Each event fires a **silent banner notification 10
minutes before** it starts (no sound, no ringing) and — once imported —
shows up automatically on your iPhone's native **Calendar widget**.

This is a **one-time import**, not a live subscription (subscribed/synced
calendar feeds often silently drop iOS alert notifications). If the plan
changes later, regenerate the file and re-import it.

## What's included

| Event | Time | Days |
|---|---|---|
| Meal 1 — Lunch + Shake | 12:00 PM | Mon–Sat |
| Meal 2 — Dinner + Oats | 10:00 PM | Mon–Sat |
| Vit D3 + Omega-3 | 12:00 PM | Mon–Sat |
| Magnesium | 10:00 PM | Mon–Sat |
| Vitamin B12 | 12:00 PM | Mon, Wed, Fri, Sat |
| Creatine | 9:00 PM | Mon–Sat |
| Gym — Full Body (fasted) | 11:00 AM | Mon, Wed, Fri |
| Badminton | 7:00 PM | Mon–Sat |
| 24hr Fast begins | 10:00 PM | Sat |
| Cheat Meal — break fast | 7:00 PM | Sun |

## How to import on iPhone

1. **Get the file onto your iPhone.** Easiest way: AirDrop it from your
   Mac to your iPhone, or email it to yourself and open the attachment
   in Mail on your iPhone.
2. **Tap the `.ics` file** when it opens (in AirDrop preview or Mail) —
   iOS will show an "Add All Events" / calendar preview screen.
3. Choose **which calendar** to add it to. If you don't already have a
   spare one, first create a new calendar named e.g. **"Obesity Code"**
   in the Calendar app (Calendars → Edit → Add Calendar) so these events
   stay visually separate from your regular calendar. Select it here.
4. Tap **Add All Events** (or "Add" per event if prompted individually).
5. Confirm notifications are allowed: **Settings → Notifications →
   Calendar → Allow Notifications** should be ON (it usually is by
   default).
6. Add the **Calendar widget** to your Home Screen if you haven't
   already: long-press Home Screen → **+** → search "Calendar" → pick a
   size → Add Widget. Your Obesity Code events will now appear there
   alongside anything else on your calendar.

That's it — this runs forever, natively, with zero ongoing app or battery
cost, and doesn't depend on the tracker web app being open.

## Regenerating after a plan change

```bash
cd tracker
node scripts/generate-ics.mjs
```

This overwrites `calendar/obesity-code-schedule.ics`. Edit the `EVENTS`
array in `tracker/scripts/generate-ics.mjs` first if times/days change,
then re-run, then re-import the new file on your iPhone (it's safe to
import over the old one — iOS will just add duplicates if UIDs mismatch,
so it's cleanest to delete the old "Obesity Code" calendar first via
Calendar → Calendars → Edit → Delete Calendar, then re-import fresh).
