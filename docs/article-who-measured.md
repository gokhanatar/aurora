# Everyone Knows 528 Hz Heals You. Who Measured It?

I spent a month building an instrument to find out. Here is what I learned before collecting a single data point.

---

Search "528 Hz" and you will find it described as the frequency of love, of DNA repair, of transformation. Search "432 Hz" and you will find that it is the natural tuning of the universe, that 440 Hz was a conspiracy, that ancient civilisations knew something we forgot.

These claims are everywhere. They have been for decades.

I am not going to argue with them. I want to know something simpler: **has anyone actually measured this?**

Not "does it feel good" — of course it might. Music affects people; there is a large and respectable literature on that. I mean the specific claim. Does *this particular number of vibrations per second*, as opposed to some other number, do something a different frequency would not?

That question has an answer. It is just that nobody seems to have gone looking for it properly.

So I built the thing that would.

---

## What I found out before I started

I expected to spend my time on acoustics. Instead I spent most of it discovering how much of what "everyone knows" turns out to be recent, invented, or backwards.

### The healing frequencies are from the 1970s

The Solfeggio set — 174, 285, 396, 417, 528, 639, 741, 852, 963 — is presented as ancient, recovered from a medieval hymn. The actual origin is a 1970s numerological exercise by Joseph Puleo, popularised in a 1998 book. There is no medieval source that lists these numbers as frequencies.

There could not be. Which brings me to the thing that reframed the whole project.

### Ancient texts contain numbers. They do not contain hertz.

Hertz is a modern unit. It requires a standardised second, and a way to count cycles against it. Nobody had that until the nineteenth century.

When Plato's *Timaeus* gives the series 1, 2, 3, 4, 8, 9, 27, that is a series of numbers. When you multiply 27 by sixteen and get 432, that is *your* arithmetic. Plato is not implicated in it.

This sounds pedantic. It is the single most important rule in the entire project. Every number in my corpus carries a tag saying how firmly it rests on its source — `direct` if the text states it, `derived` if I computed it and show the formula, `interpretive` if it comes from a later reading, `speculative` if it is a modern claim with no primary support. Every conversion from a number to a frequency is `derived`, always, without exception.

The Solfeggio frequencies are in my corpus. They score zero historical points. They are candidates to be tested, not premises to build on.

---

## Then I went looking at other civilisations

If there is a real pattern — if number and pitch really are linked in some deep way — it should show up in more than one place. So I built a corpus: **70 numbers from 25 sources across 11 civilisations**, each with its provenance and its evidence level.

Greek, Mesopotamian, Egyptian, Vedic, Hebrew, Chinese, Persian/Islamic, Turkish, Javanese, Mesoamerican.

Some of it supports the romantic version of the story. The Pythagorean ratios are real and well documented: 2:1 for the octave, 3:2 for the fifth, 4:3 for the fourth. Chinese theory independently arrives at the same place by a different route — the *sanfen sunyi* method alternates multiplying pipe lengths by 2/3 and 4/3, which is the 3:2 relationship in another dress. Two traditions, no known contact, same arithmetic. That is genuinely striking.

And then the corpus started arguing with me.

---

## The parts that did not fit

I built a section into the corpus called **counterexamples**: documented findings that argue *against* the project's own assumptions. There are eight. Here are the ones that changed how I think.

### Javanese gamelan has no standard tuning at all

Slendro and pelog are the two Javanese tuning systems. You would expect, if the universal-harmony story were right, to find them built from simple ratios.

They are not. And more than that: **there is no standard version of either one.** Each gamelan set has its own tuning, its own *embat*. An instrument from one set cannot be played with another. When Alexander Ellis measured Javanese scales in 1885 — inventing the cent, the unit we still use, in order to do it — he concluded that non-Western scales are "neither natural nor necessary."

An entire sophisticated musical culture, deliberately not standardised, not built from small integer ratios, and sounding perfectly right to the people who made it.

### The Maya had extraordinary numeracy and no pitch theory whatsoever

The Maya calendar is a masterpiece of numerical thinking. The 260-day Tzolk'in, the 365-day Haab', the 52-year Calendar Round where the two realign, a Long Count running to units of 144,000 days. They tracked Venus across centuries.

And they left no theory of pitch. No notation, no tuning system, no documented relationship between number and sound. They had flutes and drums and whistles — the instruments are in the ground — but nothing like the Greek or Chinese ratio theory.

So a civilisation can be profoundly numerate and never connect number to music. That is not a gap in the record. That is a finding.

### The 24-tone Arabic scale is not medieval

This one is widely repeated in serious literature, not just fringe writing: that Arabic music has used quarter tones since the medieval theorists.

It has not. The proof is arithmetic. Al-Fārābī gives the neutral third as 27:22 — about 354.5 cents. Ibn Sīnā gives it as 39:32 — about 342.5 cents. They disagree by twelve cents.

Under a 24-tone equal division, that interval would be exactly 350 cents for both of them. Two theorists disagreeing is the disproof: there was no equal grid to agree on. The quarter-tone system was published by Heinrich Richter in 1823, systematised by Mīkhā'īl Mishāqa shortly after, and formally adopted at the Cairo Congress of 1932 — which described its own decision, in its own words, as substituting equal temperament *for the traditional non-tempered system*. A break, not a continuation.

### Turkey's 53-comma system is from the 1930s

I am Turkish, so I checked this one carefully, expecting to find it in Ottoman sources.

It is not there. The division of the octave into 53 commas — taught everywhere as *the* Turkish system — was formalised by Arel, Ezgi and Uzdilek in the 1930s and 40s, and applied backwards. Cantemir, writing around 1700, does not state it.

There is worse. Ahmed Adnan Saygun's 1936 thesis on Turkish pentatonicism was written under the Sun-Language Theory and the Turkish History Thesis — two officially promoted nationalist doctrines, both now discredited. Turkish-language reference material says so itself.

A living tradition can acquire a precise mathematical framework centuries after the music, and that framework then gets read back into the past as though it had always been there. This happens inside serious academic traditions. It is not a failure mode unique to people who post about chakras.

### Even the clean historical ratios may not describe real music

Owen Wright is the leading scholar of medieval Arab and Persian music theory. On Ṣafī al-Dīn al-Urmawī's famous scale — the one usually summarised as a 17-note division — Wright's judgement is that it "does not provide an accurate account of the intervals then in use."

The theorist tidied reality to fit the mathematics.

That is the warning I would carry out of this entire exercise. **When a historical source gives you clean ratios, those ratios are evidence of what someone believed. They are not automatically evidence of what anyone heard.**

---

## So I built the instrument

The corpus tells you what people wrote down. It cannot tell you whether a frequency does anything. Only an experiment can do that, and the experiment has to be built so that it *can come back negative*.

That constraint drove every design decision.

**You do not know what you are listening to.** Conditions are labelled A, B, C, D. The real frequency is not shown until the study is unblinded. You cannot expect an effect from 528 Hz if you do not know which one is 528 Hz.

**The analysis plan is frozen before the data.** Eight-item preregistration checklist. Primary outcome, comparison, randomisation, blinding, exclusion rules, multiple-comparison correction — all fixed before the first trial. You cannot decide what counts as success after seeing the results.

**Underpowered studies cannot claim "no effect."** This one I learned the hard way. My first pilot design would have *missed a real effect of Cohen's d = 1.84* — a large effect, easily felt — because with five trials per condition and three comparisons, Bonferroni correction leaves you about 30% power. I nearly ran a study that could not have found what it was looking for, and would have reported that as evidence of nothing.

So the app now computes power before you start, shows the minimum detectable effect, and stores it alongside the results. A null result is only meaningful next to the number saying what you could have detected.

**A null result is a result.** It is recorded and reported like any other. If 432 Hz turns out to do nothing, the project says so.

---

## The Chladni part, because it is beautiful and also a trap

Sprinkle sand on a metal plate, vibrate it, and the grains gather into geometric patterns along the lines where the plate is not moving. It is one of the most striking demonstrations in physics.

It is also constantly misused. You will see "the pattern of 528 Hz" presented as though a frequency has an intrinsic shape.

It does not. The pattern depends on the plate: material, thickness, edge length, how the edges are held, where you drive it. The same 528 Hz on a different plate gives a completely different figure.

So I implemented the actual physics — Kirchhoff–Love thin-plate theory, with real material constants — rather than drawing something decorative. You enter your plate's parameters and it computes the modes for *that* plate. The scaling laws come out right: double the thickness and the frequencies double; double the edge length and they drop to a quarter.

One thing fell out that I did not expect. On a 20 cm steel plate, the (1,4) and (3,3) modes both land on 749.8 Hz. They are excited simultaneously and superpose. That degeneracy is where a lot of the complexity in real Chladni figures comes from — and I only found it because a test I had written failed and I went to see why.

Every simulated pattern is labelled `SIMULATION`. Photographs of real plates are labelled `REAL MEASUREMENT`. They are never mixed.

---

## Now the part where I need you

Here is the number that governs everything: detecting a moderate effect — Cohen's d = 0.5 — across four conditions needs roughly **350 trials.** About seventy hours of listening.

One person cannot produce that. I have built an instrument I cannot use properly alone.

So this is an open invitation, and it is genuine. **The bottleneck is not code. It is people.**

**If you believe these frequencies work** — you are exactly who I need. Not to be argued with. To run the experiment. Install it, do a blinded pilot, log thirty days, export your data and send it. If there is an effect, blinded data from believers is far stronger evidence than anything a sceptic could produce. If there is not, you will have found that out with your own hands rather than being told.

**If you think it is all nonsense** — same request. A null result from a properly powered study is worth more than a thousand dismissals. Right now nobody has one.

**If you have a metal plate and some sand** — build a Chladni rig and photograph the patterns. I have the physics and almost no real measurements to check it against. Record the material, thickness, edge length and boundary condition; a pattern without those cannot be interpreted.

**If you know plate vibration** — the model ignores excitation point, real clamping, material inhomogeneity and the mass of the sand itself. It is good, not right.

**If you know statistics** — I want a Bayesian hierarchical model for per-person response, sequential analysis, and a replication registry. If you have ever rolled your eyes at someone's p-value, come and argue with mine.

**If you know ancient languages or history** — some of my evidence tags are certainly wrong. Correcting one bad citation is a real contribution. Whole civilisations are still missing.

**If something confused you in the app** — that is a bug report. "I clicked this and had no idea what happened" was real feedback that led to an entire screen being rewritten.

---

Everything is open source, MIT licensed. All data stays on your device; one button exports it as readable JSON so you can look at exactly what you would be sharing before you share it.

**github.com/gokhanatar/aurora**

---

*This is not a medical device and gives no medical advice. It makes no claim that any frequency treats or prevents anything. Testing that question is the point; the question is open.*

*If 432 Hz does nothing, this project will say so. That is what makes it worth building.*
