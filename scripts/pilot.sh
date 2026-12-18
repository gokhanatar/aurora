#!/usr/bin/env bash
# AURORA-PILOT-001 — a two-stage personal pilot, sized by power analysis.
#
#   Stage 1 (screening):    3 conditions × 10 trials = 30 trials, MDE d≈1.4
#   Stage 2 (confirmation): 2 conditions × 26 trials = 52 trials, 80% power at d=0.8
#
# Usage:  bash scripts/pilot.sh [stage1|stage2|audio|power]
set -euo pipefail
cd "$(dirname "$0")/../engine" && . .venv/bin/activate
OUT=out/pilot; mkdir -p "$OUT"
CMD="${1:-stage1}"

case "$CMD" in
  power)
    echo "── Power analysis ──"
    aurora power --conditions 3 --effect 1.4 --table-n 5 10 15 20 26 35
    aurora power --conditions 2 --effect 0.8 --table-n 10 20 26 35
    ;;

  audio)
    echo "── Audio files (10 min, 48 kHz) ──"
    for f in 432 528; do
      [ -f "$OUT/${f}hz_10min.wav" ] || aurora tone "$f" --seconds 600 --output "$OUT/${f}hz_10min.wav"
    done
    aurora protocols 432 528 639 --minutes 5 8 13 --seed 7 > "$OUT/protocols.json"
    echo "  Silence control: generated inside the app (no WAV needed)."
    du -sh "$OUT"
    ;;

  stage1)
    echo "── STAGE 1: screening (3 conditions × 10 repetitions) ──"
    aurora make-study --study-id AURORA-PILOT-001-S1 --config configs/pilot_stage1.json \
      --repetitions 10 --seed 42 --primary calm \
      --exclusion "Incomplete pre/post excluded; under 80% of duration excluded; at most 2 trials per day" \
      --freeze --output "$OUT/stage1_trials.csv"
    echo
    echo "→ $OUT/stage1_trials.csv ready (30 randomized blinded trials)."
    echo "→ Complete the sessions in the app or by filling in the CSV by hand, then:"
    echo "     aurora stats $OUT/stage1_trials.csv --outcome calm --control D"
    echo "→ WARNING: Stage 1 only detects effects of d≈1.4+. A 'no effect' result is NOT EVIDENCE."
    ;;

  stage2)
    echo "── STAGE 2: confirmation (2 conditions × 26 repetitions) ──"
    echo "   Prerequisite: Stage 1 must be completed and unblinded."
    aurora make-study --study-id AURORA-PILOT-001-S2 --config configs/pilot_stage2.json \
      --repetitions 26 --seed 4242 --primary calm \
      --exclusion "Incomplete pre/post excluded; under 80% of duration excluded; at most 2 trials per day" \
      --correction none_prespecified --freeze --output "$OUT/stage2_trials.csv"
    echo
    echo "→ $OUT/stage2_trials.csv ready (52 trials, single comparison)."
    echo "→ Success criterion: p<0.05 AND |d|>=0.5 AND the 95% CI excludes zero."
    ;;

  *) echo "Usage: pilot.sh [stage1|stage2|audio|power]"; exit 1 ;;
esac
