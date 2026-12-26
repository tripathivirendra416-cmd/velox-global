export interface Plan {
  id: string
  name: string
  goal: string
  weeks: { label: string; work: string }[]
}

export const PLANS: Plan[] = [
  {
    id: 'army',
    name: '1600m Army Recruitment',
    goal: 'Target 5:00 – 5:30 min',
    weeks: [
      { label: 'Week 1–2', work: '3× easy 3 km · 6×400m @ 1:30 with 90s jog · strides 6×80m' },
      { label: 'Week 3–4', work: '4×800m @ 3:00 with 2 min rest · 5 km tempo · hill sprints 8×60m' },
      { label: 'Week 5–6', work: '3×1200m @ 4:30 · 8×200m @ 36s · long easy 6 km' },
      { label: 'Week 7–8', work: 'Time trial 1600m in Army mode · 2×1000m @ race pace · taper with strides' },
    ],
  },
  {
    id: '5k',
    name: '5K Marathon',
    goal: 'Finish strong under 30 min',
    weeks: [
      { label: 'Week 1–2', work: '3 runs of 3 km easy · 1 walk-run interval day' },
      { label: 'Week 3–4', work: '4 km easy · 5×400m faster · 5 km long run' },
      { label: 'Week 5–6', work: '20 min tempo · 6×400m · 6 km long run' },
      { label: 'Week 7–8', work: 'Race simulation 5 km · light strides · race day' },
    ],
  },
  {
    id: '10k',
    name: '10K Marathon',
    goal: 'Sub-60 min 10K',
    weeks: [
      { label: 'Week 1–3', work: '4 runs/week, 25–40 min easy · long run up to 8 km' },
      { label: 'Week 4–6', work: '5×1 km @ 10K pace · 25 min tempo · long run 10 km' },
      { label: 'Week 7–9', work: '3×2 km @ pace · hills 8×90s · long run 12 km' },
      { label: 'Week 10', work: 'Taper: 2 short runs with strides · race day' },
    ],
  },
  {
    id: '21k',
    name: '21K Half Marathon',
    goal: 'Complete 21.1 km injury-free',
    weeks: [
      { label: 'Week 1–4', work: 'Base: 4 runs/week · long run 10→14 km' },
      { label: 'Week 5–8', work: 'Tempo 6–8 km · intervals 6×1 km · long run 16 km' },
      { label: 'Week 9–11', work: 'Race-pace 10 km · long run 18–19 km' },
      { label: 'Week 12', work: 'Taper 50% volume · race day' },
    ],
  },
  {
    id: '42k',
    name: '42K Full Marathon',
    goal: 'Finish 42.2 km',
    weeks: [
      { label: 'Week 1–6', work: 'Base 35→50 km/week · long run up to 20 km' },
      { label: 'Week 7–12', work: 'Marathon-pace runs 12–16 km · long run 24–30 km' },
      { label: 'Week 13–15', work: 'Peak 60+ km/week · 32 km long run with fuelling practice' },
      { label: 'Week 16–18', work: 'Taper 3 weeks · carb load · race day' },
    ],
  },
]
