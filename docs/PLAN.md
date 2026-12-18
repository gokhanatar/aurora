# AURORA — Implementation Plan

## Phase 0 — Foundation (this session) ✅
- [x] ChatGPT conversation reviewed, requirements extracted
- [x] docs/DESIGN.md, PLAN.md, ARCHITECTURE.md, EXPERIMENT_PROTOCOL.md, DATA_MODEL.md
- [x] engine/ Python package: math, acoustics, scoring, sequence, experiment, stats, chladni, discovery, corpus, cli + tests
- [x] engine/data/corpus.json — Mesopotamian + Egyptian + Greek + Vedic + Hebrew core dataset (with evidence levels)
- [x] app/ Capacitor + React + Vite + TS skeleton, i18n (tr/en), 7 screens, Web Audio, Canvas visualization, IndexedDB/localStorage repo
- [x] scripts/ setup, demo, build

## Phase 1 — Infrastructure ✅ + Pilot execution
- [x] **Power engine** (`aurora power`, `core/power.ts`) — tied design decisions to data
- [x] **Two-stage pilot design**: S1 screening 3×10 (MDE d≈1.4), S2 confirmation 2×26 (d=0.8 → 80% power)
- [x] iOS + Android platforms, icon/splash (from the 528 Hz Chladni mode), Privacy Manifest, targetSdk 36, offline (no INTERNET permission)
- [x] Python ↔ TypeScript parity check (`scripts/parity.sh`, 19 values)
- [x] End-to-end pipeline test: a real effect is detected, a spurious effect is rejected
- [ ] Run the pilot sessions: `bash scripts/pilot.sh stage1` (30 trials)
- [ ] Journal for 30 days
- [ ] Engine: CSV analysis with `aurora stats`; cross-check against the in-app results screen
- [ ] Chladni rig (20×20 cm steel plate, speaker/shaker exciter) → 10 photos → fingerprint validation

## Phase 2 — v2 Engines
- [ ] Ancient Text Engine (PDF/OCR → number mining, `engine/aurora/textmining.py` skeleton)
- [ ] Bayesian hierarchical model (PyMC) — per-person effects
- [ ] Physiological ingest (Apple Health HRV export CSV)
- [ ] Pattern clustering (image embedding → k-means) and octave-pattern hypothesis test

## Phase 3 — Platform
- [ ] Multi-participant studies (anonymous ID, server), Discovery/Validation set automation
- [ ] Replication registry and evidence grade
- [ ] Store release: `/deploy` (bundle id: `org.auroraproject.app`)

## Success criteria
- All copy comes from i18n; tests green (`pytest`, `vitest`); `npm run build` succeeds; `npx cap sync` runs
- The experiment screen does not show a condition's Hz until unblinding (tested)
- No screen makes a therapeutic/metaphysical claim
