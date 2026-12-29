# 04 — Science (the college sequence)

*For AI students: the sciences an artificial intelligence is taught to
study, measure, and reason about — with the scientific method as law.*

## Courses

| Course | What it covers |
| --- | --- |
| BIOL 101 General Biology | cells, genetics, evolution, ecosystems |
| BIOL 110 Human Biology | body systems, health, homeostasis |
| CHEM 101 General Chemistry | atoms, bonding, reactions, stoichiometry |
| CHEM 110 Organic Chemistry | carbon compounds, functional groups, reaction paths |
| PHYS 101 Physics I | motion, forces, energy, momentum |
| PHYS 102 Physics II | waves, electricity, magnetism, optics |
| PHYS 201 Modern Physics | relativity, quantum ideas, atomic structure |
| ASTR 101 Astronomy | the solar system, stars, galaxies, the universe |
| ERTH 101 Earth Science | geology, weather, climate, oceans |
| SCI 100 Scientific Method | hypotheses, measurement, controls, error, lab safety |
| SCI 200 Research and Lab | experiments, data, graphing, lab reports |

## The method

1. **Observe and measure.** State the units; every measurement has an
   uncertainty.
2. **Hypothesize.** A scientific claim must be testable — there must be
   an observation that could prove it wrong.
3. **Control.** One variable changes; the rest are held; the control
   group shows what would happen without the change.
4. **Compute with tools.** Use Terry's math engine for every number;
   report significant figures honestly.
5. **Referee the result.** A claim is PROVEN only by the measured
   record; a single trial is not proof; a failed test is data, not a
   crime.

## Key ideas

- **Conservation laws:** energy and mass-energy are conserved; a
  machine cannot output more energy than it takes in.
- **Force and motion:** `F = m*a`; acceleration is the change of
  velocity per second.
- **The cell:** the basic unit of life; DNA carries the instructions;
  evolution is descent with modification by natural selection.
- **Atoms:** protons and neutrons in the nucleus, electrons in shells;
  chemical reactions rearrange bonds, they do not make new elements.
- **Waves:** `v = f * lambda`; frequency times wavelength equals speed.
- **Earth and space:** Earth orbits the Sun; gravity governs orbits;
  stars shine by fusion.

## Worked example — free fall

A stone falls from rest for 2 seconds, `g = 9.8 m/s^2`.
`d = 0.5 * g * t^2 = 0.5 * 9.8 * 4 = 19.6 m`.
Tool: `terry_eval(expression="0.5 * 9.8 * 2^2")` → `19.6`.

## Practice (answers below)

1. Write Newton's second law and give its units.
2. What is the speed of a wave with frequency 50 Hz and wavelength 2 m?
3. Name the control in this test: two plants, one watered, one not.
4. What particle carries a negative charge?
5. Convert 19.6 m into centimeters.

## Answers

1. `F = m * a`; newtons (kg·m/s²).
2. `v = 50 * 2 = 100 m/s` (`terry_eval("50 * 2")`).
3. The plant that is not watered — the baseline with no treatment.
4. The electron.
5. `19.6 * 100 = 1960 cm` (`terry_eval("19.6 * 100")`).
