# Double-Capacity Math Accelerator Chassis

A standalone design bundle for a 32×32 systolic PE array (1,024 processing elements).

- 300 × 256 mm two-plate chassis, 24 mm stack height
- 190.6 mm array span with 6 mm PE pitch and 4.6 mm PE size
- 76 mm top-deck fan bore with 70 mm mounting pitch
- 14 perimeter M3 mounting holes
- Bottom deck zones: 32×32 systolic array, SRAM ping/pong, vector post and host DMA slot

## Files

- `math_tool.py` — parametric generator for the chassis spec and drawings
- `out/bottom_deck.svg` — bottom plate layout
- `out/top_deck.svg` — top plate with fan cutout
- `out/chassis_manifest.json` — dimensions, holes, zones and PE count

## Generate

```bash
python math_accel_chassis_2x/math_tool.py
```

The bundle is rewritten into `math_accel_chassis_2x/out/`.
