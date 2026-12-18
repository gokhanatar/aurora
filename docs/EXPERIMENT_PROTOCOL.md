# AURORA — Experiment Protocol (Preregistration template)

## Core questions
1. Do the number/ratio/repetition structures of ancient civilizations show mathematical order beyond what chance would produce? (historical/mathematical question)
2. Do frequency + order + duration protocols derived from these structures produce subjective/physiological effects that differ from the control conditions? (experimental question)

The two questions are reported **separately**.

## Conditions (example: AURORA-PILOT-001)
| Condition | Content | Duration |
|---|---|---|
| A | 432 Hz sine | 10 min |
| B | 528 Hz sine | 10 min |
| C | 639 Hz sine | 10 min |
| D | Silence (control) | 10 min |
| E (opt.) | Random frequency (control) | 10 min |
| F (opt.) | Ambient music (control) | 10 min |

Sequence protocols: `A: 432→528→639 / 5-8-13 min`, `B: 13-8-5 reversed`, `C: single`, `D: random`, `E: silence`.

## Randomization & blinding
- In each session the condition order is shuffled with a seed; the participant only sees "Condition B".
- Volume is identical across all conditions (gain 0.15, headphones).
- Same time of day, same environment, headphones.

## Measurement
Pre / Post (0–10): energy, calm, focus, motivation, sleepiness, restlessness. `change = post − pre`.
Physiological (v2): HR, HRV, sleep, movement, respiration.

## Primary / Secondary
- Primary: `calm_change` (frozen before the experiment starts)
- Secondary: energy_change, focus_change

## Statistics
- Per condition: mean Δ, SD, 95% CI (t), Cohen's d (against control D), paired t-test
- Multiple comparisons: Bonferroni (k = conditions − 1)
- p alone is not a success criterion; effect size + CI are reported
- **Discovery set** → finalist → **Validation set**; until validation passes, the label stays "discovery"

## Power analysis (MANDATORY — before collecting data)

```bash
aurora power --conditions 3 --effect 1.4    # Stage 1: screening
aurora power --conditions 2 --effect 0.8    # Stage 2: confirmation
```

| Design | k | n/condition | Total | MDE | Power (d=0.8) |
|---|---:|---:|---:|---:|---:|
| Stage 1 screening (A/B/D) | 2 | 10 | 30 | d≈1.4 | 23% (deliberately low) |
| Stage 2 confirmation (X/D) | 1 | 26 | 52 | d≈0.8 | 80% |

**Why two stages:** a single-stage design with 4 conditions needs 35 trials per condition for d=0.8
(23 hours in total). The two-stage design reaches the same decision in ~14 hours: a cheap screening
first, then a full-power confirmation for the leading condition only.

**Rule:** an underpowered study does **not support** a "no effect" conclusion. A null result in
Stage 1 only means "no effect larger than d≈1.4". Every report states the minimum detectable effect (MDE).

In the app this calculation is live on the Experiment → Setup screen; below 80% a warning is shown, and
the power information is stored in `Study.design` and shown again on the Results screen.

## Preregistration checklist
- [ ] primary outcome defined in advance
- [ ] primary comparison defined in advance
- [ ] randomization defined
- [ ] blinding defined
- [ ] exclusion rules defined
- [ ] multiple-comparison plan defined
- [ ] analysis code frozen before unblinding
- [ ] **power analysis done; target effect size and MDE recorded**

## Measuring "luck" (30-day journal)
Predefined countable events: new_opportunity, positive_interaction, business_lead, unexpected_positive_event, goal_completion, social_interaction + mood/energy. Chain: exposure → mood → behavior → opportunity exposure → observed outcome. Correlation ≠ causation.

## Chladni
Real measurement record: frequency, plate shape/size/thickness/material, boundary condition, excitation point/direction, amplitude, temperature, image, fingerprint. Same frequency × 5 repetitions → within-frequency similarity; 527/529/530/531 Hz → resonance discontinuity; 432 vs 864 → octave-pattern hypothesis.

## Safety
20–20 000 Hz, gain ≤ 0.2, no prolonged high SPL, no medical treatment claims.
