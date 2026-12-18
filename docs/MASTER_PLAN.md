# AURORA — MASTER PLAN

> Ancient Numerical Harmonics & Human Response
> **"İnanca göre değil, veriye göre frekans keşfet."** ("Discover frequencies by data, not belief.")
>
> This document is the project's single reference: goals, architecture, mathematics, frequency generation, matching techniques,
> experiment design, statistics, Chladni, discovery engine, app usage, script system, roadmap.

---

## 0. CONTENTS

1. Goals and hypotheses
2. Scientific principles (fixed rules)
3. System architecture and directory layout
4. Data model and evidence levels
5. Ancient source dataset (corpus)
6. Math engine — all formulas
7. Frequency generation (Frequency Generator)
8. Audio engine (Audio Engine) — waveforms and synthesis
9. Spectral analysis (FFT, peak finding, feature vector)
10. Frequency matching techniques (Matching Engine)
11. Sequence engine (frequency + duration + order + repetition)
12. Scoring (AURORA Score / DNA)
13. Experiment engine (randomization, blinding, preregistration)
14. Statistics engine (Δ, CI, d, p, correction, evidence grade)
14.5 **Power analysis (Power Engine) — before the experiment starts**
15. Chladni engine (simulation + real image + fingerprint)
16. Discovery engine (evolutionary search, anomaly, scan, frequency grammar)
17. Text mining (v2)
18. App user guide (screen by screen)
19. Script system — CLI command reference and automation flows
20. Testing and validation
21. Safety
22. Roadmap (Phase 0–3)
23. Glossary

---

## 1. GOALS AND HYPOTHESES

### 1.1 Starting point (from the original conversation)
"I tried 432/528 Hz and it didn't work. Maybe there is a hidden system: a code in ancient texts of the form number → ratio → frequency → order → duration. Maybe it is not a single frequency, and you need to listen to different frequencies in a row for different durations. Can AI find this 'special' frequency? Can we match frequencies with Chladni patterns?"

### 1.2 Two separate questions (never conflated)
| # | Question | Type | How it is answered |
|---|---|---|---|
| Q1 | Do ancient number/ratio/repetition structures show mathematical order beyond what chance would produce? | historical + mathematical | corpus + ratio matching + shuffled baseline |
| Q2 | Do frequency+order+duration protocols derived from these structures produce measurable effects that differ from the control conditions? | experimental | blinded randomized experiment + statistics + replication |

### 1.3 Testable hypotheses
- **H1 (single frequency):** a specific Hz (e.g. 528) produces a `calm_change` different from the silence/random control.
- **H2 (sequence / "frequency grammar"):** the effect comes not from a single carrier but from the combination `frequency + ratio + order + duration + repetition`; different orderings of the same frequencies give different results.
- **H3 (duration):** 5-8-13 min (Fibonacci neighbors) and 13-8-5 min give different results on the same frequencies.
- **H4 (Chladni):** on the same physical rig, the same frequency gives a reproducible pattern (high within-frequency similarity); octave-related frequencies (432/864) give similar patterns.
- **H5 (behavior chain):** the chain sound → mood → behavior → perceived opportunity → observed outcome ("luck") can be traced in the journal data.
- **H0 (null):** no condition differs from the control. **This is also a valid result and is recorded.**

---

## 2. SCIENTIFIC PRINCIPLES (FIXED)

1. **AI is a tool, not a judge.** No module says "healing", "high energy" or "raises your aura".
2. **Evidence-level label is mandatory:** `direct / derived / interpretive / speculative`.
3. **"Finding the code and bending the text to fit it" is forbidden.** Hypothesis first, then data; comparison against a shuffled baseline.
4. **Frequency ≠ a single number.** Stimulus = frequency + duration + order + transition + repetition + waveform + amplitude.
5. **Real ≠ Simulation.** Chladni: `SIMULATION` and `REAL MEASUREMENT` are separate labels and separate records.
6. **Blinding.** The participant does not see a condition's real Hz until the experiment ends (A/B/C/D).
7. **Preregistration.** Primary outcome, conditions, repetitions, exclusions, correction → frozen before any data is collected.
8. **Multiple comparisons.** Bonferroni/Holm; Discovery set → Validation set; without validation the label stays "discovery".
9. **p alone is not success.** Effect size + 95% confidence interval are mandatory.
10. **Results are recorded whatever they turn out to be.** "432 → no effect" is a finding too.
11. **Safety.** 20–20 000 Hz, amplitude ≤ 0.2, no ultrasound, no medical claims.

---

## 3. SYSTEM ARCHITECTURE

```
                          ┌─────────────────────────────┐
                          │       ANCIENT SOURCES       │  corpus.json (provenance + evidence_level)
                          └──────────────┬──────────────┘
                                         ↓
                    ┌──────────── NUMBER / RATIO ENGINE ────────────┐
                    │ number → factor → ratio → cent → octave class │
                    └──────────────┬────────────────────────────────┘
                                   ↓
             ┌──────── FREQUENCY GENERATOR ────────┐      ┌──── DISCOVERY AI ────┐
             │ base × n/d, 2^k shift, family       │ ←──→ │ evolve / anomaly /   │
             └──────────────┬─────────────────────┘      │ scan / grammar       │
                            ↓                             └──────────────────────┘
             ┌──────── SEQUENCE ENGINE ────────────┐
             │ freq + duration + order + rep → STM-fingerprint  │
             └──────────────┬─────────────────────┘
                            ↓
     ┌──── AUDIO ENGINE ────┐   ┌──── SPECTRAL ────┐   ┌──── CHLADNI ────┐
     │ sine/tri/sq/saw/AM/  │ → │ FFT, peaks,      │   │ sim (n,m) /     │
     │ binaural/sweep → WAV │   │ features, match  │   │ real image → FP │
     └──────────┬───────────┘   └──────────────────┘   └────────┬────────┘
                ↓                                                ↓
     ┌──── EXPERIMENT ENGINE ────┐                    ┌── PATTERN DB ──┐
     │ prereg, randomize, blind, │                    │ similarity, IoU│
     │ pre/post, journal         │                    └────────────────┘
     └──────────┬────────────────┘
                ↓
     ┌──── STATISTICS ENGINE ────┐
     │ Δ, SD, CI, Welch t, d,    │ → evidence_grade → DISCOVERY / VALIDATION → replication
     │ Bonferroni/Holm, Spearman │
     └───────────────────────────┘
```

### 3.1 Two application layers
| Layer | Technology | Role |
|---|---|---|
| `engine/` | Python 3.11+, numpy, scipy (opt. pillow, sklearn) | Research engine, CLI, batch analysis, WAV generation, CSV statistics |
| `app/` | Capacitor 6 + React 18 + Vite + TS, react-i18next, Web Audio, Canvas, IndexedDB | Mobile app (iOS/Android): playback, visualization, blinded experiments, journal, camera |

Every engine module has a TS counterpart (same formulas, same results):

| Python | TypeScript |
|---|---|
| `aurora/math_analysis.py` | `src/core/math.ts` |
| `aurora/matching.py` | `src/core/matching.ts` |
| `aurora/scoring.py` | `src/core/scoring.ts` |
| `aurora/sequence.py` | `src/core/sequence.ts` |
| `aurora/stats.py` | `src/core/stats.ts` |
| `aurora/chladni.py` | `src/core/chladni.ts` |
| `aurora/discovery.py` | `src/core/discovery.ts` |
| `aurora/corpus.py` + `data/corpus.json` | `src/data/corpus.ts` (same JSON imported) |
| `aurora/acoustics.py` | `src/audio/engine.ts` (Web Audio) |
| `aurora/experiment.py` | `src/screens/Experiment.tsx` (makeTrials, prereg) |
| `aurora/power.py` | `src/core/power.ts` |

> Parity is verified with `scripts/parity.sh`: 19 reference values must come out identical in both engines.

### 3.2 Directory layout
```
.
├── ARCHITECTURE.md
├── docs/  DESIGN.md · PLAN.md · MASTER_PLAN.md · DATA_MODEL.md · EXPERIMENT_PROTOCOL.md
├── engine/
│   ├── aurora/ models math_analysis acoustics scoring sequence experiment stats power chladni discovery corpus matching textmining cli
│   ├── data/corpus.json      configs/{example_experiment,sequence_protocols,pilot_stage1,pilot_stage2}.json
│   ├── tests/                out/ (generated WAV/CSV)
│   └── pyproject.toml
├── app/
│   ├── src/ i18n/ core/ audio/ data/ components/ screens/ test/
│   ├── capacitor.config.ts   package.json  vite.config.ts
├── scripts/ setup.sh · engine-demo.sh · build-app.sh · pilot.sh · parity.sh · parity/
└── app/{ios,android}/  (Capacitor platforms)
```

---

## 4. DATA MODEL AND EVIDENCE LEVELS

### 4.1 Evidence levels
| Level | Meaning | Example | Score penalty |
|---|---|---|---|
| `direct` | Stated explicitly in the primary source | Timaeus 1,2,3,4,8,9,27; 2:1 octave | 0 |
| `derived` | Mathematical derivative of a documented relationship | 432 × 3/2 = 648 | −5 |
| `interpretive` | Later interpretation / found by counting | 108 japa, gematria 26 | −15 |
| `speculative` | Modern claim with no primary-source support | "528 Hz repairs DNA" | −30 |

### 4.2 Hypothesis status
`candidate → tested → validated | rejected`
`validated` only after **replication in the validation set**.

### 4.3 Tables (docs/DATA_MODEL.md)
`sources, numbers, ratios, frequencies/candidates, stimuli, studies, trials, results, journal, patterns`

### 4.4 Provenance record (for every number)
```
Number: 27
Source: GRK-TIM (Plato, Timaeus 35b–36b)
Extraction: explicit
Evidence: direct
─────
Frequency: 576 Hz
Origin: derived
Formula: 432 × 4/3
Source ratio: R-4-3 (fourth)
```
This makes an error such as "576 appears as Hz in an ancient text" impossible.

---

## 5. ANCIENT SOURCE DATASET (corpus.json)

| Civilization | Source | Numbers | Level |
|---|---|---|---|
| Greek | Pythagorean tradition (Philolaus, Archytas, Nicomachus) | 1,2,3,4 (tetraktys=10), 9:8 | direct |
| Greek | Plato, Timaeus 35b–36b | 1,2,3,4,8,9,27; 256:243 leimma | direct |
| Mesopotamian | Base-60 system | 60, 12, 6, 360 | direct/derived |
| Mesopotamian | ETCSL temple hymns | 7 (repetition) | interpretive |
| Egyptian | Pyramid Texts (2350–2150 BCE) | 4, 9 (Ennead) | interpretive/direct |
| Egyptian | Book of the Dead, Spell 125 | 42 | direct (counted) |
| Egyptian | Sistrum, Harper's Songs | 3 | interpretive |
| Vedic | Rigveda, Gayatri (RV 3.62.10) | 24 (3×8), 10 mandala, 3 (AUM) | direct/interpretive |
| Vedic | Nāṭyaśāstra, japa | 7 svara, 22 śruti, 108 | direct/interpretive |
| Hebrew | Tanakh | 7, 12, 40, 70 | direct |
| Hebrew | Gematria | 26 (YHWH), 18 (chai) | interpretive |
| Modern | Solfeggio / 432 movement | 174…963, 432, 528 | speculative |

**Numbers shared across civilizations (descriptive):** 3, 4, 7, 9, 10, 12. This overlap is not evidence of a "hidden frequency code"; it is only grounds for candidacy.

**Reference ratio matches (from direct numbers):** 2:1, 3:2, 4:3, 9:8, 5:4, 6:5 etc. — `aurora corpus structure`.

---

## 6. MATH ENGINE — FORMULAS

### 6.1 Number theory
- **Primality test:** trial division, `p ≤ √n`.
- **Prime factors:** `432 = 2⁴·3³`, `528 = 2⁴·3·11`, `639 = 3²·71`, `741 = 3·13·19`, `852 = 2²·3·71`, `963 = 3²·107`.
- **Digit sum:** `ds(n) = Σ digits`; **digital root:** `dr(n) = 1 + (n−1) mod 9` (n>0). E.g. `dr(528)=6`, `dr(432)=9`, `dr(639)=9`.
- **Factor complexity:** `|{distinct primes}|` → low complexity = simple integer relationships.

### 6.2 Octave equivalence
```
octave_reduce(f) = f · 2^k  such that  1 ≤ f·2^k < 2
octave_class(f)  = octave_reduce(f)          (e.g. 528 → 1.03125, 432 → 1.6875, 864 → 1.6875)
```
Same octave class = same pitch class (432 ≡ 864 ≡ 216).

### 6.3 Cents (pitch distance)
```
cents(f1, f2) = 1200 · log2(f1 / f2)
1 octave = 1200¢, 1 semitone (ET) = 100¢, perceptual threshold ≈ 5–8¢
```
Example: `cents(528, 523.25)` = 15.6¢ (528 is 15.6¢ sharp of C5=523.25).

### 6.4 Note mapping
```
midi = round(69 + 12·log2(f / A4))
note = NAMES[midi mod 12] + (⌊midi/12⌋ − 1)
```
A4 = 440 (standard) and A4 = 432 (alternative) are two separate columns; 432 = A4 (A4=432), 528 = C5 (in both).

### 6.5 Reference ratios (Pythagorean + just intonation)
| Label | Ratio | Cents |
|---|---|---|
| unison | 1:1 | 0 |
| octave | 2:1 | 1200 |
| fifth | 3:2 | 701.955 |
| fourth | 4:3 | 498.045 |
| major_second | 9:8 | 203.910 |
| major_third_just | 5:4 | 386.314 |
| minor_third_just | 6:5 | 315.641 |
| major_sixth_just | 5:3 | 884.359 |
| minor_seventh_harmonic | 7:4 | 968.826 |
| leimma (Timaeus) | 256:243 | 90.225 |

**Ratio distance:** `err = cents(octave_reduce(f), octave_reduce(n/d))`, for all references, in ascending order.

### 6.6 Extracting ratios from number pairs
```
for (a,b) in pairs(numbers): g = gcd(a,b); ratio = (max/g):(min/g)
match if cents(octave_reduce(ratio), octave_reduce(ref)) ≤ 8¢
```
E.g. Timaeus {1,2,3,4,8,9,27} → 2:1, 3:2, 4:3, 9:8, 27:8 (=27:8 → octave-reduced to 27:16 = 905.9¢, the Pythagorean major sixth).

### 6.7 Harmonic series
```
h_k = k · f0,  k = 1..8
528 → 528, 1056, 1584, 2112, 2640, 3168, 3696, 4224
```
Ratios between harmonics: 2:1, 3:2, 4:3, 5:4, 6:5 … (this is where the natural reference ratios come from).

### 6.8 Timaeus sequences
The double sequence `1,2,4,8` (2ⁿ) and the triple sequence `1,3,9,27` (3ⁿ). The intervals between them are filled in with 3:2 and 4:3 via the arithmetic/harmonic means (Timaeus 36a). This is extracted automatically by `ratios_between`.

---

## 7. FREQUENCY GENERATION (FREQUENCY GENERATOR)

### 7.1 From number to frequency (2ᵏ shift)
```
f = N · 2^k   such that  lo ≤ f ≤ hi   (default 100–1000 Hz)
27  → 27·2⁴ = 432        (! 27 → 432, the largest number in the Timaeus)
108 → 108·2² = 432
7   → 7·2⁶  = 448
12  → 12·2⁵ = 384
40  → 40·2³ = 320
42  → 42·2³ = 336
```
> Note: `27·16 = 432` and `108·4 = 432` are mathematically correct; **this does not mean the ancient texts knew 432 Hz** (Hz is a modern unit). Label: `derived`.

### 7.2 Ratio family
```
family(base) = { label: base · n/d  → 2^k into the audible range }
family(432): octave 864, fifth 648, fourth 576, major_second 486, major_third 540, minor_third 518.4, sixth 720, seventh 756
family(528): 1056, 792, 704, 594, 660, 633.6, 880, 924
```

### 7.3 Candidate sources
| Source | Label | Example |
|---|---|---|
| Popular claims | popular / speculative | 174…963 |
| Corpus numbers × 2ᵏ | derived | 27→432, 42→336 |
| Corpus ratios × base | derived | 432×3/2=648 |
| User | user | 417.37 |
| Discovery (evolve/scan/anomaly) | discovery | 431.8, 529.1 |

### 7.4 Limits
`20 ≤ f ≤ 20 000 Hz`; no ultrasound is generated; in the app the slider is logarithmic (`log2` scale).

---

## 8. AUDIO ENGINE

### 8.1 Waveforms
```
sine:      x(t) = A·sin(2πft)
triangle:  x = 4·|φ − 0.5| − 1,   φ = (ft) mod 1
square:    x = sign(0.5 − φ)
saw:       x = 2φ − 1
harmonic:  x = Σ a_k · sin(2π k f t), normalize → A
AM:        x = A·sin(2πft) · [1 − m + m·(0.5 + 0.5·sin(2π f_m t))]
binaural:  L = sin(2πft), R = sin(2π(f+Δ)t)      (Δ = beat Hz)
sweep:     logarithmic chirp f0 → f1
silence:   zeros
```
Envelope: 20 ms attack, 80 ms release (click prevention). **A ≤ 0.2** (MAX_AMPLITUDE) — locked at the code level.

### 8.2 Python (WAV)
`aurora tone 528 --seconds 20 --waveform sine --output out/528.wav` → 48 kHz, 16-bit PCM.
`render_stimulus(stim)` joins a sequence from steps + gaps + repetitions.

### 8.2b Frequency range — from infrasound to ultrasound
| Band | Range | Audible? | Note |
|---|---|---|---|
| Infrasound | 0.1 – 20 Hz | no | Can be felt as vibration; normal speakers cannot reproduce it |
| Bass | 20 – 250 Hz | yes | |
| Mid | 250 – 4 000 Hz | yes | The human voice and most music live here |
| Treble | 4 – 20 kHz | yes | |
| Ultrasound | 20 – 96 kHz | no | Nyquist limit: on a 48 kHz device the ceiling is 24 kHz |

The app generates and analyzes the full range; for inaudible/unreproducible bands it shows an
**honest warning** (`isRenderable`, `bandOf`). The slider is logarithmic.

### 8.2c Multi-layer audio (frequency stacking)
Each layer has its own oscillator + gain node, and all of them mix into a shared master:
```
LIVE layer    → the live frequency driven by the slider (cannot be deleted)
+ layer       → FREEZES the current frequency (the slider no longer affects it)
```
**Amplitude normalization:** for N layers, each one is scaled by `1/√N` — otherwise the
summed signal clips (distorts, produces noise). The master gain is still ≤ 0.2.

Example: 432 + 528 + 639 Hz at once → a chord-like structure; each layer can be muted separately.

### 8.2d Hard stop
`setTargetAtTime` is an **exponential** approach; mathematically it never reaches zero.
This causes the "I stopped it but a very faint sound remains" problem. Fix:
```
stop()   → short ramp, then cancelScheduledValues + setValueAtTime(0)
panic()  → silence immediately, shut down oscillators, clear nodes
```
The panic button is on the Home, Sequence and Experiment screens.

### 8.3 App (Web Audio)
`OscillatorNode → GainNode → AnalyserNode → destination`
- Smooth frequency/amplitude transitions with `setTargetAtTime`
- `playStimulus()` plays the steps with a timer; in a blinded experiment the Hz callback is not shown in the UI
- `AnalyserNode.fftSize = 4096` → waveform (`getFloatTimeDomainData`) + spectrum (`getByteFrequencyData`)

### 8.4 Every stimulus is a separate condition
"528 Hz sine" ≠ "music containing 528 Hz" ≠ "528 Hz square wave". Waveform, amplitude, duration and harmonic content are recorded; the fingerprint (STM-…) changes.

---

## 9. SPECTRAL ANALYSIS

```
x[n] · hann[n] → rFFT → |X[k]|,  f_k = k · sr / N
normalize: |X| / max|X|
peaks: find_peaks(|X|, distance, height=0.01) → top 10 (by magnitude)
```
**Feature vector (for ML):**
```
[ fundamental_hz, harmonic_2, harmonic_3, spectral_centroid, spectral_bandwidth,
  rms, crest_factor, duration_s, silence_ratio ]
spectral_centroid = Σ f·P / Σ P,  bandwidth = sqrt(Σ (f−c)²·P / Σ P),  crest = peak/rms
```
Use: verifying that a generated WAV really is 528 Hz (`aurora analyze-audio out/528.wav` → 528.0 Hz, mag 1.0).

---

## 10. FREQUENCY MATCHING TECHNIQUES (MATCHING ENGINE)

| # | Technique | Formula / Method | Purpose | Command |
|---|---|---|---|---|
| 1 | **Cent distance** | `c = |1200·log2(f1/f2)|`, match if `c ≤ 8¢` | Are two frequencies perceptually the same? | `aurora match f1 f2` |
| 2 | **Octave equivalence** | `c' = min(c, 1200−c)`, octave-reduced | 432 ≡ 864 ≡ 216 | `match` (cents_octave) |
| 3 | **Rational ratio** | `f1/f2 ≈ n/d`, denominator ≤ 16 (continued fraction / `Fraction.limit_denominator`), error in cents, reference label, complexity `n+d` | 648:432 → 3:2 "fifth" | `match` (rational) |
| 4 | **Harmonic relation** | `f1 ≈ k·f2` or shared harmonic `p·f1 ≈ q·f2` (min p+q) | 1056 = 2×528; 432 and 648 → 2·648=3·432=1296 | `match` (harmonic) |
| 5 | **Spectral peak matching** | Measured peak ↔ target Hz, tolerance 15¢ | Does the recording/speaker really produce the target? | `spectral_match(peaks, targets)` |
| 6 | **Sequence DTW** | Dynamic Time Warping, cent metric, `(n+m)`-normalized | Are protocols of different lengths similar? | `aurora match-sequence --a … --b …` |
| 7 | **Transition profile (transposition-invariant)** | `Δ_i = 1200·log2(f_{i+1}/f_i)`; DTW on the profile | 432→528→639 and 864→1056→1278 share the same "grammar" | `match-sequence` |
| 8 | **Pattern fingerprint similarity** | `1 − ‖v_a − v_b‖ / √dim`, v = [sym, radial, complexity, density, nodes/64, angle/180] | Chladni A ↔ B (e.g. 87%) | `aurora pattern --compare-sim` |
| 9 | **Mask IoU** | `|A∩B| / |A∪B|` (resampled) | Pixel-wise pattern similarity | `chladni.mask_similarity` |
| 10 | **Feature-space clustering** | k-means (numpy), z-normalized feature vector | 100 000 candidates → clusters; e.g. 432→Pattern 17 | `matching.cluster_frequencies` |
| 11 | **Anomaly** | z-score Euclidean distance > μ + zσ | Candidates that stand apart from the majority | `aurora anomalies …` |
| 12 | **Corpus number matching** | integer = corpus value | Historical score | `scoring.historical_from_corpus` |

**Suggested thresholds:** perceptual 5–8¢, recording verification 15¢, sequence 50¢, pattern similarity ≥ 0.8 "same mode".

**In the app:** Analyze screen → "Matching" card (1–4), Lab → Chladni (8, 9), Lab → Discovery (10, 11), Sequence → transition profile (7).

---

## 11. SEQUENCE ENGINE

### 11.1 Stimulus definition
```json
{ "sequence": [432, 528, 639], "durations": [300, 480, 780], "gap_s": 0.5,
  "repetitions": 1, "waveform": "sine", "amplitude": 0.15, "sample_rate": 48000 }
→ stimulus_id = "STM-" + sha1(payload)[:10]      (deterministic fingerprint)
total_seconds = (Σ dur + gap·(n−1)) · repetitions = 1561 s
```

### 11.2 Comparison set (5 conditions per hypothesis)
| Condition | Content | What it tests |
|---|---|---|
| A_forward | 432→528→639 / 5-8-13 min | the hypothesis |
| B_reversed | same frequencies, 13-8-5 min | duration order |
| C_single | 432 × 26 min | sequence vs. single frequency |
| D_random | 3 random frequencies (100–1000) / 5-8-13 | the frequency itself |
| E_silence | silence / 5-8-13 | general listening/sitting effect |

`aurora protocols 432 528 639 --minutes 5 8 13 --seed 0`

### 11.3 Permutations
n frequencies → n! orderings (`permutations_of`). 3 frequencies = 6 protocols; 36 with duration permutations.

---

## 12. SCORING (AURORA SCORE)

```
mathematical_score (0–40):
  +5  integer
  +max(0, 10 − 2·|distinct primes|)
  +25 nearest reference ratio ≤ 8¢ | +10 ≤ 25¢

historical_score (0–40):
  min(30, 5·source count) + (10 if explicit) − penalty(evidence_level)

exploratory_score = math + historical            ← ranking only
experimental_score = NULL (requires an experiment)
replication_score  = NULL (requires validation)
```
Examples: 432 → M 13 + H 0 (speculative → 0) = 13; 27 → M 5+8+… ; 528 → M 5+4=9, H 0.
**No score means "healing"** — every output has a `warning` field.

AURORA DNA (app Home): Math / Historical / Acoustic / Experimental / Replication bars.

---

## 13. EXPERIMENT ENGINE

### 13.1 Preregistration checklist (7 items; "Freeze" stays disabled until all are ✓)
1. primary outcome defined (`calm|energy|focus|motivation|sleepiness|restlessness`)
2. primary comparison defined (≥2 conditions, ≥1 control)
3. randomization defined (seeded shuffle)
4. blinding defined (A/B/C labels; Hz hidden)
5. exclusion rules written down
6. multiple-comparison plan (bonferroni)
7. analysis code frozen before unblinding (`frozen_at`)

### 13.2 Randomization
```
order = shuffle(conditions, seed + repetition_index)      # different order for each repetition
labels = shuffle(A,B,C,…, seed ^ 0x5EED)                  # real condition → anonymous letter
latin_square(n) → n orders, each condition once in each position  # order-effect counterbalancing
```

### 13.3 Session flow
`PRE (6 × 0–10) → LISTEN (Hz hidden, progress bar) → POST (6 × 0–10) → note → save`
`change = post − pre`

### 13.4 Discovery / Validation
```
10 000 candidates → 8 000 discovery → 50 finalists → 500 validation trials → 10 confirmed
```
"discovery" in the discovery set → replication in the validation set → "validated".

### 13.5 Physiological (v2)
HR, HRV (RMSSD), sleep, movement, respiration, skin conductance — Apple Health CSV import.

---

## 14. STATISTICS ENGINE

```
Per-condition Δ = post − pre (primary outcome)
mean, SD (ddof=1), SE = SD/√n
95% CI = mean ± t_{0.975, n−1} · SE
Welch t (condition vs control): t = (m1−m2)/√(s1²/n1 + s2²/n2),  df Welch–Satterthwaite
Cohen d = (m1−m2) / s_pooled,  s_pooled = √[((n1−1)s1² + (n2−1)s2²)/(n1+n2−2)]
Bonferroni: p_adj = min(1, p·k),  k = number of conditions − 1
Holm: ordered p_(i) · (m − i + 1), cumulative max
Order effect: Spearman ρ (order_index, Δ)
Journal: Spearman ρ (exposure_t, Σ events_{t+1})
```
**Evidence grade**
| n | p_adj | |d| | grade |
|---|---|---|---|
| <5 | — | — | insufficient |
| ≥5 | <0.05 | ≥0.5 | discovery (validated if replicated) |
| ≥5 | <0.10 | ≥0.3 | weak_signal |
| ≥5 | otherwise | — | null |

In the app, `stats.ts` computes the t-CDF via the regularized incomplete beta function (Lanczos gamma); Python uses `scipy.stats`.

---

## 14.5 POWER ANALYSIS (POWER ENGINE) — BEFORE the experiment starts

> This section was added during the Phase 1 implementation. The reason is a concrete finding: **with n=5, even a very
> large true effect such as d=1.84 stayed at p=0.063 after Bonferroni** — i.e. it was not detected.

### 14.5.1 Why it is mandatory
An underpowered study misleads in both directions:
- A real effect is missed → "no effect" is wrongly concluded
- The "no effect" result is **mistaken for evidence** → when in fact nothing has been shown

This is why the `preregistration` must now also include the target effect size and power.

### 14.5.2 Power table (Welch t + Bonferroni k=3, α=0.05, simulation)
| n/condition | d=0.5 | d=0.8 | d=1.0 | d=1.5 | d=2.0 |
|---:|---:|---:|---:|---:|---:|
| 5 | 4% | 8% | 12% | 30% | 54% |
| 10 | 8% | 23% | 37% | 76% | 95% |
| 15 | 14% | 37% | 58% | 94% | 100% |
| 20 | 19% | 51% | 73% | 98% | 100% |
| 30 | 30% | 72% | 91% | 100% | 100% |

### 14.5.3 Sample size required for 80% power
| Target d | n/condition (k=3) | Total (4 conditions) | Duration (10 min/trial) |
|---:|---:|---:|---:|
| 0.5 | 88 | 352 | ~70 hours |
| 0.8 | 35 | 140 | ~23 hours |
| 1.0 | 23 | 92 | ~18 hours |
| 1.5 | 11 | 44 | ~8 hours |

### 14.5.4 Key design consequence: fewer conditions > more conditions
| Design | k | n/condition (d=0.8, 80%) | Total duration |
|---|---:|---:|---:|
| 4 conditions | 3 | 35 | 23 hours |
| 3 conditions | 2 | 21 (d=1.0) | 10.5 hours |
| **2 conditions** | **1** | **26** | **8.7 hours** |

> For the same power, the 2-condition design is **2.7×** cheaper than the 4-condition one.
> This is the numerical proof of why the idea of "let's test 10 000 frequencies" undermines
> itself statistically: every extra condition increases the multiple-comparison penalty.

### 14.5.5 API
```python
power.power_two_sample(n, effect_d, comparisons, alpha, sims)  # detection probability
power.required_n(effect_d, comparisons, target_power)          # required n
power.detectable_effect(n, comparisons, target_power)          # MDE
power.plan(conditions, effect_d, target_power, minutes)        # full plan
```
```bash
aurora power --conditions 4 --effect 0.8 --table-n 5 10 20 35
```
In the app: a live power panel on the Experiment → Setup screen; below 80%, a **red warning** and a
recommended repetition count. The power information is stored in `Study.design` and shown again on the
Results screen — so a "no effect" result can never be read without context.

---

## 15. CHLADNI ENGINE — REAL PLATE PHYSICS

### 15.1 The most important physical fact
> **A Chladni pattern is NOT a function of frequency alone.**
> The same 528 Hz produces a completely different pattern on a different plate.

The pattern is set by: **material** (E, ρ, ν) · **thickness** h · **edge length** L ·
**boundary condition** · **excitation point**. So the system computes
**"plate + frequency → resonant mode"**, not "frequency → pattern".

### 15.2 Kirchhoff–Love thin-plate equations
```
D      = E·h³ / (12(1−ν²))                    plate flexural rigidity
f(m,n) = λ(m,n)/(2π) · √(D / (ρ·h·L⁴))        modal frequency

λ(m,n) = π²(m² + n²)                          simply supported (analytical)
λ(m,n) = π²((m±½)² + (n±½)²)                  free/clamped (Ritz approximation)
```

**Scaling laws** (verified by tests):
| Change | Effect on frequency |
|---|---|
| Thickness ×2 | frequency ×2 (f ∝ h) |
| Edge ×2 | frequency ÷4 (f ∝ 1/L²) |
| Steel → Aluminum | changes in proportion to √(E/ρ) |
| Free → Clamped | increases (the edge stiffens the plate) |

### 15.3 Mode superposition (Lorentzian response)
A real plate vibrates not in a single mode but in a **sum of modes** weighted by proximity to resonance:
```
A(f) = 1 / √[(1 − (f/fᵢ)²)² + (2ζ·f/fᵢ)²]      ζ = 0.006 (typical metal damping)
w(x,y) = Σᵢ A(fᵢ) · φᵢ(x,y)
sand → |w| < threshold  (nodal lines)
```

### 15.4 Mode degeneracy
On a square plate, more than one mode can fall on **the same frequency**. Example (20 cm steel, 1 mm, free):
```
(1,4) → 749.8 Hz     0.5² + 3.5² = 12.5
(3,3) → 749.8 Hz     2.5² + 2.5² = 12.5
```
Both are excited at exact resonance and superpose. **Much of the complexity and beauty of real
Chladni patterns comes from this** — the code reproduces it.

### 15.5 Example: resonances of a 20 cm, 1 mm steel plate
```
(1,1)   30 Hz   (1,2)  150 Hz   (2,2)  270 Hz   (1,3)  390 Hz
(2,3)  510 Hz   (1,4)  750 Hz   (3,3)  750 Hz   (2,4)  870 Hz
```
On this plate, 528 Hz is at 70% proximity to the (2,3) mode — a pattern forms, but it is not the sharpest.
963 Hz, on the other hand, is close to no resonance; **on a real rig the sand does not form a clear pattern**,
and the app warns about this explicitly.

### 15.6 Real image (REAL MEASUREMENT)
```
camera → square crop → 96×96 grayscale → Otsu threshold → sand mask
```
Fingerprint: symmetry · radial symmetry · complexity · density · node count · dominant angle.
Every record is stored together with the plate parameters — **a Chladni record without parameters
cannot be interpreted**.

### 15.7 Accuracy limits (honest disclosure)
The model covers: material, thickness, size, boundary condition, mode superposition, damping.
It does not cover: the position of the excitation point, the plate's actual mounting points, material
inhomogeneity, sand grain size/mass, air drag, temperature.
This is why the simulation keeps the **SIMULATION** label; a real measurement is **REAL MEASUREMENT**.

---

## 16. DISCOVERY ENGINE (DISCOVERY AI)

### 16.1 Evolutionary search
```
Gen 0: [432, 528, 639, 741, 852, 963]
fitness(f) = measured effect (if any)  |  mathematical_score/40 (otherwise → "exploratory")
select: best keep=6
mutation: f · 2^(U(−15,15)/1200)      (±15¢)
combination: √(a·b) | a·(b/a)^{½,1½,⅔,3/2} | a+b   → fold into 20–20 000 Hz
children=12 → Gen k+1 → repeat
```
Fitness counts as "measured" only when it comes **from experiment data**; otherwise it is purely mathematical exploration.

### 16.2 Anomaly
Feature vector `[log2 f, |primes|, dr/9, cent_err/600, prime, math/40]` → z-normalize → Euclidean → `> μ + 1.5σ` is an anomaly.

### 16.3 Scan
`f_{i+1} = f_i · 2^(step¢/1200)` (50¢ step) → the top 20 by mathematical score.

### 16.4 Frequency grammar
`sequence_transitions(protocols, responses)` → mean response per transition (f_i→f_j). "Which transitions do the high-response protocols share?" — shows whether a protocol such as `528→639→432` holds up in validation.

### 16.5 ML roadmap
Logistic Regression → Random Forest → Gradient Boosting → Bayesian Hierarchical (per person) → Anomaly Detection → Ranking. All of them feed the `experimental` column; none of them is a judge.

---

## 17. TEXT MINING (v2 skeleton — `textmining.py`)
```
explicit_numbers: \b\d{1,6}\b + number words (en/tr)
repetition_counts: word repetitions (≥4 letters)
structure: line/word/line lengths
ratio_matches: number pairs → reference ratio
shuffled_baseline: 50 trials with random numbers in the same range → p_empirical
```
Rule: **Counting ≠ decoding.** A match that does not beat the baseline is not a "code".

---

## 18. APP USER GUIDE

### 18.1 Home — top to bottom
1. **Frequency card:** large Hz, band label (Infrasound/Bass/Mid/Treble/Ultrasound + audibility),
   logarithmic slider (0.1 Hz – 96 kHz), number input, preset chips (174…963).
2. **▶ Play · + Add layer · Silence all** (panic). Waveform and amplitude (each with a ? explanation).
3. **AURORA DNA** — in the top half of the screen, visible without scrolling: Math / Historical /
   Experimental / Replication bars + notes (A4=440 and 432) + the warning "the exploratory score is not evidence of an effect".
4. **Layers:** the LIVE layer follows the slider; added layers stay fixed.
   Each layer can be muted/deleted separately. The total frequency stack is summarized at the bottom.
5. **Waveform + Spectrum** (real-time AnalyserNode).
6. **Chladni** (SIMULATION badge) + a "the pattern depends on the plate" note.

### 18.2 Analyze
Number theory card → harmonics → reference ratio cent table → frequency family → corpus matches (with badges) → exploratory score (with warning) → **Matching** (enter another frequency: cents, octave cents, rational ratio, harmonic, shared harmonic).

### 18.3 Library
On first launch it is seeded from the corpus (popular + derived). Filter: origin. Row → loads it into Home. Status picker: candidate/tested/validated/rejected. Add a custom frequency.

### 18.4 Sequence
Template chips (A–E) → step table (Hz, min; 0 = silence) → gap, repetitions, waveform → total duration, STM fingerprint, transition profile (cents) → Save / ▶ play (progress bar).

### 18.5 Experiment
- **Setup:** primary outcome; pick conditions from saved protocols (+ silence control added automatically); repetitions; seed; exclusion rule; 7-item preregistration checklist → **Freeze & start**.
- **Session:** "Condition B" (Hz: hidden) → 6 Before ratings → Listen → 6 After ratings → note → save. Repeated until all trials are done.
- **Results:** table (n, Mean Δ, 95% CI, Cohen d, adj. p), evidence grade, order effect ρ, Bonferroni warning → **Unblind** (only once all trials are done) → condition → Hz becomes visible.

### 18.6 Journal
Today: mood, energy (0–10) + 6 countable events + protocol listened to → save. Chart (choose a metric; protocol days in yellow). Exposure → next-day event correlation (ρ) + "not causation" warning.

### 18.7 Lab
- **Chladni:** enter Hz → simulation on the left (computed from the plate parameters), photo on the right
  (camera/gallery) → real fingerprint, % similarity to the simulation, same-Hz repeat similarity.
  **Plate panel:** material · edge condition · size · thickness → mode (m,n), nearest resonance,
  % proximity to resonance, this plate's resonance list (tap to jump to that frequency).
  If far from resonance, a warning: "real sand may not form a clear pattern".
- **Resonance Map:** low/high/step → scan → complexity(f) line + real measurement points.
- **Discovery:** initial population, generations → evolutionary search → chips (anomalies highlighted) → tap → added to the library as "discovery/candidate". Scan table.

### 18.8 Language
Top right "Language: TR/EN" — all copy lives in `src/i18n/tr.json` / `en.json`.

---

## 19. SCRIPT SYSTEM

### 19.1 Setup
```bash
bash scripts/setup.sh          # engine venv + pip install -e ".[dev,image]"; app npm install
```

### 19.2 CLI reference (`cd engine && source .venv/bin/activate`)
| Command | What it does |
|---|---|
| `aurora analyze 528` | number theory, notes, harmonics, reference ratio cents, corpus score, family |
| `aurora compare 432 528 639 741` | ranking by exploratory score |
| `aurora match 648 432` | report from 4 matching techniques |
| `aurora match-sequence --a 432 528 639 --b 864 1056 1278` | DTW + transition profile |
| `aurora tone 528 --seconds 20 --waveform sine --output out/528.wav` | generate a WAV |
| `aurora sequence 432 528 639 --minutes 5 8 13 --output out/seq.wav` | protocol WAV + JSON |
| `aurora protocols 432 528 639 --minutes 5 8 13 --seed 0` | A–E comparison set |
| `aurora analyze-audio out/528.wav` | FFT peaks + feature vector |
| `aurora corpus [summary\|structure\|candidates\|numbers] --base 432` | dataset, shared structure, derived candidates |
| `aurora chladni 528 --output out/chl528.png` | simulation + fingerprint (+PNG) |
| `aurora pattern foto.jpg --frequency 528 --compare-sim` | real-image fingerprint |
| `aurora resonance-map --lo 100 --hi 1000 --step 10` | complexity(f) |
| `aurora make-study --config configs/example_experiment.json --repetitions 3 --seed 42 --freeze --output out/trials.csv` | randomized + blinded trial CSV + preregistration |
| `aurora simulate-trials out/trials.csv` | DEMO fake null data |
| `aurora stats out/trials.csv --outcome calm --control D` | Δ, CI, d, p, correction, order effect |
| `aurora evolve 432 528 639 --generations 3` | evolutionary candidates |
| `aurora anomalies 100 200 300 400 7919.5` | anomalies |
| `aurora scan --lo 100 --hi 1000 --step-cents 50 --top 20` | scan |
| `aurora power --conditions 4 --effect 0.8` | power analysis: required n, MDE, power table |
| `aurora mine metin.txt` | number mining + shuffled baseline |

### 19.3 Automation flows
**Pilot study (`scripts/pilot.sh [stage1|stage2|audio|power]`):**
```
power        → power analysis tables (drive the design decision)
audio        → 432/528 Hz 10 min WAV + protocol JSON
stage1       → screening: 3 conditions × 10 repetitions = 30 blinded trials (MDE d≈1.4)
  [human sessions → fill in CSV → aurora stats … --control D]
stage2       → confirmation: winning condition vs silence, 2 × 26 = 52 trials (80% power at d=0.8)
  success criterion: p<0.05 ∧ |d|≥0.5 ∧ 95% CI ∌ 0  →  'validated'
```

**Engine parity (`scripts/parity.sh`):**
```
Python reference (19 values) ↔ TypeScript reference → exact comparison
```
**Chladni sweep:**
```
for f in 20..2000: chladni f → PNG + fingerprint → resonance-map → CSV
```
**Discovery loop:**
```
corpus candidates → compare → evolve → anomalies → pick 20 → make-study → stats → fitness → evolve (measured)
```

### 19.4 App
```bash
cd app && npm run dev            # in the browser
npm test                         # vitest (core)
npm run build && npx cap sync    # iOS/Android
npx cap open ios | android
```

---

## 20. TESTING AND VALIDATION
- `engine/tests/` — 25 tests: number theory, octave/cents, derivation, ratio matching, audio safety limit, FFT verification (528 → 528±1), stimulus duration, fingerprint determinism, randomization/blinding, preregistration, null-data statistics, evolution range check, matching (3:2, harmonic, DTW, transposition), mining, power-engine monotonicity, **end-to-end pipeline test** (`test_pipeline.py`: an injected real effect comes out as 'discovery', a spurious effect is rejected as 'null', insufficient power is flagged, blinding does not leak, randomization counterbalances order).
- `app/src/test/` — 19 vitest tests: math, matching, sequence, stats, chladni, discovery, power (432 → 2⁴·3³; 648/432 → 3:2; DTW 0; an n=5 design is flagged as 'underpowered').
- `scripts/parity.sh` — Python ↔ TypeScript: 19 reference values exactly equivalent.
- Manual: the Hz is not visible on the Experiment screen before unblinding; every piece of copy comes from i18n (`grep -r "\"[A-ZÇĞİÖŞÜ][a-z]" src/screens` returns nothing).

## 21. SAFETY
Amplitude lock (0.2) in both Python and Web Audio; headphone warning; 20–20 kHz; no prolonged high SPL; no medical treatment/diagnosis claims; data stays on the device (IndexedDB), no cloud.

## 22. ROADMAP
| Phase | Content | Status |
|---|---|---|
| 0 | Docs, engine (11 modules + CLI + 19 tests), app (7 screens, i18n), scripts | ✓ |
| 1 | Power engine, two-stage pilot (S1 screening 3×10, S2 confirmation 2×26), platforms (iOS+Android), icon/splash, privacy, parity verification | ✓ |
| 1b | Running the pilot sessions (human data), 30-day journal, Chladni rig photos | — |
| 2 | Ancient Text Engine (PDF/OCR), Bayesian hierarchical, HRV import, pattern clustering, octave-pattern test | — |
| 3 | Multi-participant platform, Discovery/Validation automation, replication registry, store release (`/deploy`, org.auroraproject.app) | — |

## 22.5 TERM EXPLANATION SYSTEM (in-app)

In the app, every technical term has a **(?)** icon next to it; tapping it opens a plain-language
explanation. 38 terms are defined in both languages (`i18n → glossary`):

| Group | Terms |
|---|---|
| Sound | amplitude, frequency, waveform, harmonic, octave, octave class, spectrum, FFT, layer |
| Range | infrasound, ultrasound, Nyquist |
| Music/math | cent, ratio, digital root, prime |
| Chladni | chladni, node, resonance, mode, **plate effect**, symmetry, complexity |
| Experiment | blinding, preregistration, primary outcome, randomization, control |
| Statistics | Cohen d, p-value, confidence interval, Bonferroni, power, MDE |
| Evidence | evidence level, exploratory score, simulation, DTW |

Example (amplitude): *"Sesin gücü — ne kadar yüksek çaldığı. 0 = sessiz, 0.2 = güvenli üst
sınır. Frekansı (perdeyi) değiştirmez, sadece şiddetini."* (en: *"How loud the sound is. 0 = silent,
0.2 = safe maximum. It does not change the pitch, only the intensity."*)

---

## 23. GLOSSARY
**Cent** 1/100 of a semitone · **Octave class** value reduced to [1,2) by 2ᵏ · **Stimulus** frequency+duration+order+repetition+waveform+amplitude bundle · **Preregistration** analysis plan frozen before data collection · **Blinding** the participant does not know the condition · **Bonferroni** p·k correction · **Cohen d** standardized effect size · **DTW** sequence-alignment distance · **Chladni** sand nodal pattern on a vibrating plate · **Discovery/Validation** discovery and confirmation datasets · **Evidence level** direct/derived/interpretive/speculative.
