# AURORA — Product Design

> Ancient Numerical Harmonics & Human Response
> **"İnanca göre değil, veriye göre frekans keşfet."** ("Discover frequencies by data, not belief.")

## 1. What is it for?

AURORA is a research app that turns "healing/special frequency" claims (432, 528, Solfeggio, ancient numbers…)
into **testable hypotheses** instead of accepting them as true. The user:

1. **Analyzes** any frequency (mathematics, ratios, harmonics, musical note, Chladni simulation).
2. **Generates candidate frequencies and sequences** from numbers found in ancient sources (Pythagoras, Plato, Sumer, Egypt, Vedic, Hebrew).
3. Listens to these candidates in **blinded, randomized** personal experiments and gives before/after ratings.
4. Keeps a 30-day **journal** (turning the feeling that "my luck opened up" into measurable events).
5. Sees the results **statistically**: effect size, confidence interval, multiple-comparison warning.
6. Photographs a physical Chladni experiment, extracts a **pattern fingerprint** and matches it to a frequency.
7. The discovery engine (evolutionary + anomaly) generates new candidates → tested again.

### Design principles (agreed in the original conversation; fixed)

| Principle | What it means in the app |
|---|---|
| AI is a tool, not a judge | No screen says "healing/high energy"; only measured properties and effects |
| Evidence-level label | Every number/frequency: `DIRECT / DERIVED / INTERPRETIVE / SPECULATIVE` |
| Real ≠ Simulation | Chladni: separate `SIMULATION` and `REAL MEASUREMENT` badges |
| Blinding | During an experiment, conditions are named "A/B/C/D"; the real Hz stays hidden until the experiment ends |
| Preregistration | Before an experiment starts, the primary outcome + conditions are frozen (preregistration) |
| Multiple comparisons | Discovery / Validation set split; Bonferroni warning |
| Frequency ≠ a single number | Stimulus = frequency + duration + order + transition + repetition + waveform |
| Safety | Amplitude limit, 20–20 000 Hz, no ultrasound, no medical claims |

## 2. Screens (mobile, bottom tabs + stack)

```
┌ Tabs ─────────────────────────────────────────────────────┐
│ Home │ Library │ Sequence │ Experiment │ Journal │ Lab      │
└───────────────────────────────────────────────────────────┘
```

### 2.1 Home — Frequency Card
```
┌───────────────────────────────┐
│       AURORA FREQUENCY        │
│          528.000 Hz           │  ← large number, slider + input
│       ╭──────────────╮        │
│       │   CHLADNI    │        │  ← live simulation (SIMULATION badge)
│       │   PATTERN    │        │
│       ╰──────────────╯        │
│  Waveform  ~~/\/\/\/\~~       │  ← canvas, real time
│  Spectrum  ▂▃▂▅▂████▂▃▂▂      │  ← AnalyserNode FFT
│  Math  ████████  Hist ██      │  ← AURORA DNA bars
│  [▶ Play] [Analyze] [+Library]│
└───────────────────────────────┘
```
- Web Audio `OscillatorNode` (sine/triangle/square/saw), gain ≤ 0.2, 20 ms fade.
- Waveform: `AnalyserNode.getFloatTimeDomainData`; Spectrum: `getByteFrequencyData`.
- Chladni simulation: square-plate modal formula `cos(nπx/L)cos(mπy/L) − cos(mπx/L)cos(nπy/L)`; (n, m) is derived from the frequency. **Always labeled SIMULATION.**

### 2.2 Analyze (Home → Analyze)
Cards: integer / prime / factors / digit sum / digital root; nearest note (both A4=440 and A4=432); **cent** distance to reference ratios (2:1, 3:2, 4:3, 9:8, 5:4, 6:5); harmonic series (1x–8x); octave class; numbers that appear in the corpus (with evidence-level badges); **Exploratory Score** (Math + Historical) and a disclaimer.

### 2.3 Library — Candidate Library
List: popular candidates (174…963, 432), corpus-derived candidates (432×3/2=648 etc.), user candidates, and those from Discovery. Filters: source / evidence level / score. Each row: Hz, DNA mini-bar, source badge, `hypothesis_status` (candidate / tested / validated / rejected).

### 2.4 Sequence Builder — Acoustic Protocol
Steps: frequency + duration (min) + transition gap; repetition count; waveform. Preset templates: `A: 432→528→639 / 5-8-13 min`, `B: reversed`, `C: single frequency`, `D: random`, `E: silence`. The JSON fingerprint is displayed, saved and played back.

### 2.5 Experiment — Blinded Experiment
1. **Setup (preregistration):** primary outcome (calm/energy/focus), conditions (protocols), repetition count, seed. "Freeze" → can no longer be changed.
2. **Session:** Condition "B" (Hz hidden) → pre 0–10 (energy, calm, focus, motivation, sleepiness, restlessness) → listen → post → note.
3. **Results (unblind):** mean Δ per condition, 95% CI, Cohen's d, paired test, Bonferroni warning; discovery/validation label.

### 2.6 Journal — 30 Days
Daily: mood, energy, new_opportunity, positive_interaction, business_lead, unexpected_positive_event, goal_completion, social_interaction + the protocol listened to that day. Chart: day × metric; correlation (exposure vs. next-day behavior) — with a "not causation" warning.

### 2.7 Lab — Chladni Analyzer & Discovery
- **Chladni Analyzer:** camera/gallery → grayscale → threshold → pattern isolation → fingerprint (symmetry, radial symmetry, complexity, density, node count, dominant angle) → save with Hz + plate parameters (shape, size, thickness, material, excitation point) → similarity comparison (%). Badge: **REAL MEASUREMENT**.
- **Resonance Map:** frequency × pattern_complexity scatter.
- **Discovery:** evolutionary search (mutation ± cents, combination), anomaly detection (z-score) → new candidate list → add to Library as "candidate".

## 3. Visual language
- Dark background (#0B0F19), aurora gradient accent (teal→purple), monospace numbers (Hz), soft cards.
- Badge colors: DIRECT green, DERIVED blue, INTERPRETIVE yellow, SPECULATIVE gray; SIMULATION purple, REAL turquoise.
- All copy lives in `src/i18n/tr.json` + `en.json` (no hardcoded strings).

## 4. Out of scope (v1)
Cloud sync, accounts, HRV/Apple Watch integration (v2), real-time multi-user studies, PDF/OCR ancient-text engine (v2; a skeleton exists on the Python side).
