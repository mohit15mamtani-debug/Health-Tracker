import type { DayPlan } from '../types';

/**
 * Restructured meal plan: original 4-meal/day plan (breakfast, lunch,
 * evening snack/shake, dinner) consolidated into 2 eating occasions per
 * the Obesity Code coaching plan:
 *   MEAL 1 (~12:00 PM) = old lunch + protein shake (+coffee)
 *   MEAL 2 (~10:00 PM) = old breakfast (oats/chilla + fruit + nuts) + old dinner
 * This keeps total food/macros identical, just fewer insulin-spike events/day.
 */
export const MEAL_PLAN: DayPlan[] = [
  {
    day: 'mon',
    focus: 'High fibre day · Vitamin C, Iron',
    meal1: {
      title: 'Meal 1 — Lunch + Shake',
      time: '12:00 PM',
      kcal: 930,
      items: [
        { name: 'Paneer Bhurji', detail: '100g, tomato/onion/capsicum, minimal oil' },
        { name: 'Bhindi sabzi', detail: 'dry, minimal oil' },
        { name: 'Salad', detail: 'Cucumber + Carrot + Raw Beetroot' },
        { name: '2 Rotis + Curd', detail: '1 katori curd' },
        { name: 'Protein shake', detail: '1 scoop SuperYou in cold black coffee' },
        { name: 'Double toned milk', detail: '1 glass (250ml)' },
      ],
      note: 'Bhurji scramble style, no gravy. Bhindi dry roasted.',
    },
    meal2: {
      title: 'Meal 2 — Dinner + Oats',
      time: '10:00 PM',
      kcal: 1045,
      items: [
        { name: 'Protein oats', detail: '1 serving, cooked in double toned milk (250ml)' },
        { name: 'Almonds + Walnuts', detail: '5 almonds, 2–3 walnut halves' },
        { name: 'Papaya + Apple', detail: '1 cup papaya + half small apple' },
        { name: 'Amla', detail: '1 fresh or 1 tsp powder' },
        { name: 'Moong Dal', detail: '1 katori' },
        { name: 'Palak sabzi', detail: 'dry, garlic tadka' },
        { name: '1 Roti' },
      ],
      note: 'Palak is iron-rich, pairs with Vitamin C from amla.',
    },
  },
  {
    day: 'tue',
    focus: 'Gut health day · Fermented foods, Magnesium',
    meal1: {
      title: 'Meal 1 — Lunch + Shake',
      time: '12:00 PM',
      kcal: 940,
      items: [
        { name: 'Paneer Tikka (Air Fried)', detail: '100g, yogurt marinade' },
        { name: 'Methi Aloo sabzi', detail: 'dry' },
        { name: 'Salad', detail: 'Tomato + Onion + Cucumber' },
        { name: '2 Rotis + Curd', detail: '1 katori curd' },
        { name: 'Protein shake', detail: '1 scoop SuperYou in cold black coffee' },
        { name: 'Double toned milk', detail: '1 glass (250ml)' },
      ],
      note: 'Air fry paneer tikka — no oil needed. Methi good for blood sugar/liver.',
    },
    meal2: {
      title: 'Meal 2 — Dinner + Oats',
      time: '10:00 PM',
      kcal: 1040,
      items: [
        { name: 'Protein oats', detail: '1 serving, cooked in double toned milk (250ml)' },
        { name: 'Almonds + Walnuts', detail: '5 almonds, 2–3 walnut halves' },
        { name: 'Banana + Strawberries', detail: '1 small banana + small handful strawberries' },
        { name: 'Raw garlic', detail: '1 small clove (if tolerated)' },
        { name: 'Dosa + Sambhar + Chutney', detail: '2 medium dosas, small paneer-aloo filling' },
      ],
      note: 'Dosa is fermented — good for gut health. Keep filling minimal.',
    },
  },
  {
    day: 'wed',
    focus: 'Protein variety day · Zinc, B vitamins',
    meal1: {
      title: 'Meal 1 — Lunch + Shake',
      time: '12:00 PM',
      kcal: 950,
      items: [
        { name: 'Chole (chickpeas)', detail: '1 katori' },
        { name: 'Lauki sabzi', detail: 'dry' },
        { name: 'Salad', detail: 'Raw Beetroot + Carrot + Cucumber' },
        { name: '2 Rotis + Curd', detail: '1 katori curd' },
        { name: 'Protein shake', detail: '1 scoop SuperYou in cold black coffee' },
        { name: 'Double toned milk', detail: '1 glass (250ml)' },
      ],
      note: 'Chole is high protein + zinc + iron.',
    },
    meal2: {
      title: 'Meal 2 — Dinner + Chilla',
      time: '10:00 PM',
      kcal: 1015,
      items: [
        { name: 'Besan Chilla', detail: '2 medium (onion, tomato, green chilli, minimal oil)' },
        { name: 'Apple + Papaya', detail: '1 small apple + half cup papaya' },
        { name: 'Flaxseeds', detail: '1 tbsp' },
        { name: 'Masoor Dal', detail: '1 katori (or Dal Makhni small portion — once/week)' },
        { name: 'Gobi Aloo sabzi', detail: 'dry, minimal oil' },
        { name: '1 Roti' },
      ],
      note: 'Besan chilla replaces oats today — higher protein, good zinc source.',
    },
  },
  {
    day: 'thu',
    focus: 'Anti-inflammatory day · Omega-3, Vitamin A',
    meal1: {
      title: 'Meal 1 — Lunch + Shake',
      time: '12:00 PM',
      kcal: 935,
      items: [
        { name: 'Paneer Masala', detail: '100g, tomato-onion gravy, minimal oil' },
        { name: 'Guar Phali sabzi', detail: 'dry' },
        { name: 'Salad', detail: 'Cucumber + Raw Onion + Lemon squeeze' },
        { name: '2 Rotis + Curd', detail: '1 katori curd' },
        { name: 'Protein shake', detail: '1 scoop SuperYou in cold black coffee' },
        { name: 'Double toned milk', detail: '1 glass (250ml)' },
      ],
      note: 'Guar phali is high fibre, good for blood sugar. Lemon aids iron absorption.',
    },
    meal2: {
      title: 'Meal 2 — Dinner + Oats',
      time: '10:00 PM',
      kcal: 1055,
      items: [
        { name: 'Protein oats', detail: '1 serving, cooked in double toned milk (250ml)' },
        { name: 'Almonds + Walnuts', detail: '5 almonds, 2–3 walnut halves (highest omega-3 nut)' },
        { name: 'Seasonal fruit', detail: 'Mango / Guava / Orange — 1 serving' },
        { name: 'Beetroot juice', detail: 'small glass, fresh pressed, no sugar' },
        { name: 'Soy + Dal Mixed Kebabs', detail: 'air fried, besan binder, no maida' },
        { name: 'Shimla Mirch Pyaz sabzi', detail: 'dry' },
        { name: '1 Roti' },
      ],
      note: 'Soy-dal kebabs are excellent protein. Air fry only.',
    },
  },
  {
    day: 'fri',
    focus: 'Calorie-controlled day · Calcium, Potassium',
    meal1: {
      title: 'Meal 1 — Lunch + Shake',
      time: '12:00 PM',
      kcal: 940,
      items: [
        { name: 'Chilli Paneer (dry)', detail: '100g, no maida batter' },
        { name: 'Matar sabzi', detail: 'dry' },
        { name: 'Salad', detail: 'Cucumber + Tomato + Raw Beetroot' },
        { name: '2 Rotis + Curd', detail: '1 katori curd' },
        { name: 'Protein shake', detail: '1 scoop SuperYou in cold black coffee' },
        { name: 'Double toned milk', detail: '1 glass (250ml)' },
      ],
      note: 'Chilli paneer dry style — no batter, toss in minimal oil.',
    },
    meal2: {
      title: 'Meal 2 — Dinner + Oats',
      time: '10:00 PM',
      kcal: 1025,
      items: [
        { name: 'Protein oats', detail: '1 serving, cooked in double toned milk (250ml)' },
        { name: 'Almonds + Walnuts', detail: '5 almonds, 2–3 walnut halves' },
        { name: 'Papaya + Amla', detail: '1 cup papaya + amla' },
        { name: 'Toor Dal', detail: '1 katori' },
        { name: 'Karela sabzi', detail: 'bitter gourd — excellent for liver, blood sugar' },
        { name: '1 Roti' },
      ],
      note: 'Karela is one of the best vegetables for fatty liver support.',
    },
  },
  {
    day: 'sat',
    focus: 'Flex day · Fibre, Selenium (1 indulgence allowed)',
    meal1: {
      title: 'Meal 1 — Lunch + Shake',
      time: '12:00 PM',
      kcal: 980,
      items: [
        { name: 'Paneer Kebabs (Air Fried)', detail: '100g — OR Idli (3–4) + Sambhar + Chutney' },
        { name: 'Veg Fritter', detail: 'once/week allowed — shallow fried, mixed veg, keep to 2–3 small' },
        { name: 'Salad', detail: 'Carrot + Cucumber + Raw Onion' },
        { name: '2 Rotis + Curd', detail: 'skip rotis if having idli · 1 katori curd' },
        { name: 'Protein shake', detail: '1 scoop SuperYou in cold black coffee' },
        { name: 'Double toned milk', detail: '1 glass (250ml)' },
      ],
      note: 'Saturday fritter allowed — helps long-term adherence.',
    },
    meal2: {
      title: 'Meal 2 — Dinner + Oats',
      time: '10:00 PM',
      kcal: 1040,
      items: [
        { name: 'Protein oats', detail: '1 serving, cooked in double toned milk (250ml)' },
        { name: 'Almonds + Walnuts', detail: '5 almonds, 2–3 walnut halves' },
        { name: 'Mixed fruit bowl', detail: 'apple + papaya + seasonal fruit' },
        { name: 'Flaxseeds', detail: '1 tbsp stirred into oats' },
        { name: 'Chana Dal or Moong Dal', detail: '1 katori' },
        { name: 'Mixed Veg sabzi', detail: 'minimal oil' },
        { name: '1 Roti or small rice', detail: 'post-badminton glycogen refill' },
      ],
      note: 'Rice option fine tonight — post-badminton carb replenishment.',
    },
  },
  {
    day: 'sun',
    focus: '24hr fast (Sat evening → Sun evening) → 1 cheat meal with family',
    isCheatDay: true,
    cheatNote:
      'Fast from Saturday dinner until Sunday evening. Break the fast with your one family meal out — start with lighter/salad items first, enjoy it fully, no guilt. This is the "feast follows fast" cycle the book itself recommends.',
  },
];

export const getDayPlan = (day: DayPlan['day']) =>
  MEAL_PLAN.find((d) => d.day === day)!;
