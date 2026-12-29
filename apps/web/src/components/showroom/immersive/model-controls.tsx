import { Rotate3D, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { m } from "@/paraglide/messages.js";
import type { View } from "./camera";

const paints = [
  ["#00764b", m.paint_green],
  ["#155ac6", m.paint_blue],
  ["#bfc4c9", m.paint_silver],
  ["#c01833", m.paint_red],
] as const;

const presets = [
  ["front", m.view_front],
  ["side", m.view_side],
  ["rear", m.view_back],
] as const;

export const defaultPaint = paints[0][0];

type Props = {
  paint: string;
  view: View | null;
  setPaint: (color: string) => void;
  preset: (angle: View) => void;
  zoom: (step: number) => void;
};

export function ModelControls({ paint, view, setPaint, preset, zoom }: Props) {
  return (
    <div className="model-controls">
      <div className="paint-options" role="group" aria-label={m.paint()}>
        {paints.map(([color, label]) => (
          <button
            key={color}
            aria-pressed={paint === color}
            aria-label={label()}
            title={label()}
            onClick={() => setPaint(color)}
          >
            <span style={{ backgroundColor: color }} />
          </button>
        ))}
      </div>
      <div
        className="view-switch absolute flex items-center"
        role="group"
        aria-label={m.camera_angle()}
      >
        <span className="model-hint">{m.model_gestures()}</span>
        <Rotate3D className="mx-2.5 size-4 text-primary" strokeWidth={1.7} />
        {presets.map(([angle, label]) => (
          <button key={angle} aria-pressed={view === angle} onClick={() => preset(angle)}>
            {label()}
          </button>
        ))}
      </div>
      <div className="stage-tools camera-tools flex">
        <button className="icon-action" aria-label={m.camera_further()} onClick={() => zoom(-0.35)}>
          <ZoomOut />
        </button>
        <button className="icon-action" aria-label={m.camera_closer()} onClick={() => zoom(0.35)}>
          <ZoomIn />
        </button>
        <button
          className="icon-action"
          aria-label={m.camera_reset()}
          onClick={() => preset("front")}
        >
          <RotateCcw />
        </button>
      </div>
    </div>
  );
}
