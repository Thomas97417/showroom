import { Box, Camera, Minimize, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { interactiveModel, sceneImage, type Car } from "@/lib/showroom/catalog";
import { m } from "@/paraglide/messages.js";
import { ModelArrows } from "./carousel";
import { ImmersiveModel } from "./immersive/immersive-model";

type StageProps = {
  car: Car;
  expanded: boolean;
  canStep: boolean;
  onStep: (offset: number) => void;
  onExpand: () => void;
  onExit: () => void;
};

export function Stage({ car, expanded, canStep, onStep, onExpand, onExit }: StageProps) {
  const [rear, setRear] = useState(false);
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    if (!expanded) setZoom(false);
  }, [expanded]);
  const start = useRef<{ x: number; y: number } | null>(null);
  const current = sceneImage(car, rear);
  const [previous, setPrevious] = useState(current);
  const model = interactiveModel(car);

  useEffect(() => {
    const image = new Image();
    image.src = sceneImage(car, !rear);
  }, [car, rear]);

  const photoControls = (
    <>
      <div
        className="gesture-area absolute touch-pan-y"
        onTouchStart={({ touches }) => {
          start.current =
            touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
        }}
        onTouchEnd={({ changedTouches }) => {
          if (!start.current) return;
          const x = changedTouches[0].clientX - start.current.x;
          const y = changedTouches[0].clientY - start.current.y;
          if (Math.abs(x) > 46 && Math.abs(x) > Math.abs(y) * 1.5) onStep(x > 0 ? -1 : 1);
          start.current = null;
        }}
      />
      <div
        className="view-switch absolute flex items-center"
        role="group"
        aria-label={m.camera_angle()}
      >
        <Camera className="mx-2.5 size-4" strokeWidth={1.7} />
        <button aria-pressed={!rear} onClick={() => setRear(false)}>
          {m.view_front()}
        </button>
        <button aria-pressed={rear} onClick={() => setRear(true)}>
          {m.view_back()}
        </button>
        {model && !expanded && (
          <button className="open-model" aria-label={m.view_3d()} onClick={onExpand}>
            <Box className="size-4" /> 3D
          </button>
        )}
      </div>
      {expanded && (
        <button
          className="icon-action stage-tools"
          aria-pressed={zoom}
          aria-label="Zoom"
          onClick={() => setZoom(!zoom)}
        >
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
      )}
    </>
  );

  return (
    <>
      <div className="studio-scene" data-zoom={zoom && expanded}>
        <img alt="" src={previous} className="scene-photo" aria-hidden />
        <img
          alt={[car.brand, car.model, rear ? m.view_back() : m.view_front()].join(" ")}
          draggable={false}
          key={current}
          src={current}
          fetchPriority="high"
          className="scene-photo scene-change"
          onAnimationEnd={() => setPrevious(current)}
        />
      </div>
      {expanded && model ? (
        <ImmersiveModel src={model.src} rear={rear} fallback={photoControls} />
      ) : (
        photoControls
      )}
      {expanded && (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-9">
            <h1 className="racing-type text-xl sm:text-3xl">
              {car.brand} {car.model}
            </h1>
            <button
              autoFocus
              className="icon-action pointer-events-auto"
              aria-label={m.exit_immersive()}
              onClick={onExit}
            >
              <Minimize />
            </button>
          </div>
          <div className="absolute right-6 bottom-7 sm:right-10">
            <ModelArrows onStep={onStep} disabled={!canStep} />
          </div>
        </>
      )}
    </>
  );
}
