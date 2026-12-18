/**
 * Option 3 · "Your numbers". Standard formulas, nothing gym-specific and no claims:
 *  - BMI with the Asian cut-offs (WHO expert consultation, 2004)
 *  - BMR by Mifflin–St Jeor
 *  - TDEE = BMR × activity factor
 *  - goal calories: −500 kcal to lose, +300 kcal to gain (never below BMR)
 *  - protein 1.6 g per kg, water ~35 ml per kg
 */
export type Sex = "m" | "f";
export type Aim = "lose" | "keep" | "gain";

export const ACTIVITY = [
  { id: "sit", label: "Desk", note: "little exercise", f: 1.2 },
  { id: "light", label: "Light", note: "1–3 days", f: 1.375 },
  { id: "mod", label: "Active", note: "3–5 days", f: 1.55 },
  { id: "high", label: "Very", note: "6–7 days", f: 1.725 },
  { id: "max", label: "Athlete", note: "twice a day", f: 1.9 },
] as const;
export type ActivityId = (typeof ACTIVITY)[number]["id"];

export const AIMS: { id: Aim; label: string }[] = [
  { id: "lose", label: "Lose fat" },
  { id: "keep", label: "Maintain" },
  { id: "gain", label: "Build muscle" },
];

/** Asian BMI bands: [upper bound, label, class] */
export const BMI_BANDS = [
  { max: 18.5, label: "Underweight", c: "c1" },
  { max: 23, label: "Healthy range", c: "c2" },
  { max: 25, label: "Overweight", c: "c3" },
  { max: Infinity, label: "Obese range", c: "c4" },
] as const;

/** BMI scale shown 12 → 40; the marker position as a percentage. */
export const BMI_MIN = 12;
export const BMI_MAX = 40;

export type BodyIn = { sex: Sex; age: number; height: number; weight: number; activity: ActivityId; aim: Aim };

export function numbers(i: BodyIn) {
  const m = i.height / 100;
  const bmi = i.weight / (m * m);
  const band = BMI_BANDS.find((b) => bmi < b.max) ?? BMI_BANDS[3];
  const bmr = 10 * i.weight + 6.25 * i.height - 5 * i.age + (i.sex === "m" ? 5 : -161);
  const f = ACTIVITY.find((a) => a.id === i.activity)?.f ?? 1.375;
  const tdee = bmr * f;
  const goal = i.aim === "lose" ? Math.max(bmr, tdee - 500) : i.aim === "gain" ? tdee + 300 : tdee;
  const protein = 1.6 * i.weight;
  const water = (35 * i.weight) / 1000;
  const marker = Math.min(100, Math.max(0, ((bmi - BMI_MIN) / (BMI_MAX - BMI_MIN)) * 100));
  return {
    bmi: Math.round(bmi * 10) / 10,
    band,
    marker,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    goal: Math.round(goal / 10) * 10,
    protein: Math.round(protein),
    water: Math.round(water * 10) / 10,
  };
}

export const fmt = (n: number) => n.toLocaleString("en-IN");
