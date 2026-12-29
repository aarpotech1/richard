from dataclasses import dataclass, asdict
import json
from pathlib import Path


@dataclass(frozen=True)
class ChassisSpec:
    """Double-capacity math accelerator chassis: 32x32 systolic PE array."""

    outer_w_mm: float = 300.0
    outer_h_mm: float = 256.0
    plate_t_mm: float = 3.0
    standoff_h_mm: float = 18.0
    corner_r_mm: float = 8.0
    hole_d_mm: float = 3.2
    hole_inset_mm: float = 8.0
    array_dim: int = 32
    pe_pitch_mm: float = 6.0
    pe_size_mm: float = 4.6
    fan_bore_d_mm: float = 76.0
    fan_hole_pitch_mm: float = 70.0

    @property
    def array_span_mm(self) -> float:
        return round((self.array_dim - 1) * self.pe_pitch_mm + self.pe_size_mm, 2)

    @property
    def stack_height_mm(self) -> float:
        return round(self.plate_t_mm * 2 + self.standoff_h_mm, 2)

    @property
    def pe_count(self) -> int:
        return self.array_dim * self.array_dim


def m3_mount_holes(spec: ChassisSpec) -> list[tuple[float, float]]:
    xs = [
        spec.hole_inset_mm,
        spec.outer_w_mm * 0.35,
        spec.outer_w_mm * 0.50,
        spec.outer_w_mm * 0.65,
        spec.outer_w_mm - spec.hole_inset_mm,
    ]
    ys = [
        spec.hole_inset_mm,
        spec.outer_h_mm * 0.35,
        spec.outer_h_mm * 0.65,
        spec.outer_h_mm - spec.hole_inset_mm,
    ]
    holes = []
    for x in xs:
        for y in ys:
            on_edge = x in (xs[0], xs[-1]) or y in (ys[0], ys[-1])
            if on_edge and len(holes) < 16:
                holes.append((round(x, 2), round(y, 2)))
    return holes


def zones(spec: ChassisSpec) -> dict[str, dict[str, float]]:
    span = spec.array_span_mm
    ax = round((spec.outer_w_mm - span) / 2.0, 2)
    ay = round((spec.outer_h_mm - span) / 2.0, 2)
    return {
        "systolic_32x32": {"x": ax, "y": ay, "w": span, "h": span},
        "sram_ping_west": {"x": 12.0, "y": ay, "w": 36.0, "h": span},
        "sram_pong_north": {"x": ax, "y": 10.0, "w": span, "h": 18.0},
        "vector_post_east": {"x": 250.0, "y": ay, "w": 38.0, "h": span},
        "host_dma_slot": {"x": 90.0, "y": 230.0, "w": 120.0, "h": 10.0},
    }


def render_svg(spec: ChassisSpec, deck: str) -> str:
    w, h = spec.outer_w_mm, spec.outer_h_mm
    r = spec.hole_d_mm / 2.0
    z = zones(spec)
    lines = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}mm" height="{h}mm" viewBox="0 0 {w} {h}">',
        f'  <rect x="0" y="0" width="{w}" height="{h}" rx="{spec.corner_r_mm}" fill="none" stroke="#111" stroke-width="0.35"/>',
    ]
    for hx, hy in m3_mount_holes(spec):
        lines.append(f'  <circle cx="{hx}" cy="{hy}" r="{r}" fill="none" stroke="#c00" stroke-width="0.25"/>')

    if deck == "bottom":
        for name, box in z.items():
            stroke = "#c00" if name == "host_dma_slot" else "#06c"
            dash = "" if name == "host_dma_slot" else ' stroke-dasharray="1.5,1"'
            lines.append(
                f'  <rect x="{box["x"]}" y="{box["y"]}" width="{box["w"]}" height="{box["h"]}" '
                f'rx="2" fill="none" stroke="{stroke}" stroke-width="0.25"{dash}/>'
            )
    elif deck == "top":
        cx, cy = w / 2.0, h / 2.0
        half = spec.fan_hole_pitch_mm / 2.0
        lines.append(f'  <circle cx="{cx}" cy="{cy}" r="{spec.fan_bore_d_mm / 2.0}" fill="none" stroke="#c00" stroke-width="0.3"/>')
        for dx in (-half, half):
            for dy in (-half, half):
                lines.append(f'  <circle cx="{cx + dx}" cy="{cy + dy}" r="{r}" fill="none" stroke="#c00" stroke-width="0.25"/>')

    lines.append("</svg>")
    return "\n".join(lines) + "\n"


def export_bundle(out_dir: str | Path | None = None) -> None:
    spec = ChassisSpec()
    if out_dir is None:
        out_dir = Path(__file__).resolve().parent / "out"
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    (out / "bottom_deck.svg").write_text(render_svg(spec, "bottom"), encoding="utf-8")
    (out / "top_deck.svg").write_text(render_svg(spec, "top"), encoding="utf-8")
    manifest = {
        "spec": asdict(spec),
        "capacity": "double",
        "pe_count": spec.pe_count,
        "array_span_mm": spec.array_span_mm,
        "stack_height_mm": spec.stack_height_mm,
        "m3_holes_mm": m3_mount_holes(spec),
        "zones_mm": zones(spec),
    }
    (out / "chassis_manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")


if __name__ == "__main__":
    export_bundle()
