import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import { MeshStandardMaterial, TextureLoader } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { m } from "@/paraglide/messages.js";
import { frameCar, Orbit, type Controls, type View } from "./camera";
import { defaultPaint, ModelControls } from "./model-controls";
import { concretePath, Studio } from "./studio";
import "./viewer.css";

export function clearViewerCache(src: string) {
  useLoader.clear(GLTFLoader, src);
  useLoader.clear(TextureLoader, concretePath);
}

type ViewerProps = { src: string; rear: boolean; onLost: () => void };

export default function Viewer({ src, rear, onLost }: ViewerProps) {
  const { scene, materials } = useLoader(GLTFLoader, src, (loader) =>
    loader.setMeshoptDecoder(MeshoptDecoder),
  );
  const controls = useRef<Controls>(null);
  const invalidate = useRef<() => void>(null);
  const [view, setView] = useState<View | null>(rear ? "rear" : "front");
  const [paint, setPaint] = useState<string>(defaultPaint);
  const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useLayoutEffect(() => {
    const body = materials.Paint;
    if (body instanceof MeshStandardMaterial) body.color.set(paint);
    invalidate.current?.();
  }, [materials, paint]);

  function preset(angle: View) {
    if (controls.current) frameCar(controls.current, angle, animate);
    invalidate.current?.();
    setView(angle);
  }

  function zoom(step: number) {
    void controls.current?.zoom(step, animate);
    invalidate.current?.();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const actions: Record<string, () => void> = {
      ArrowLeft: () => controls.current?.rotate(-0.2, 0, animate),
      ArrowRight: () => controls.current?.rotate(0.2, 0, animate),
      ArrowUp: () => controls.current?.rotate(0, -0.15, animate),
      ArrowDown: () => controls.current?.rotate(0, 0.15, animate),
      "+": () => zoom(0.35),
      "-": () => zoom(-0.35),
      "0": () => preset("front"),
    };
    if (!actions[event.key]) return;
    event.preventDefault();
    if (event.key.startsWith("Arrow")) setView(null);
    actions[event.key]();
    invalidate.current?.();
  }

  return (
    <>
      <div
        className="model-viewport"
        tabIndex={0}
        role="group"
        aria-label={m.view_3d()}
        aria-description={m.model_keyboard()}
        onKeyDown={onKeyDown}
      >
        <div className="model-frame">
          <Canvas
            camera={{ position: [6.9, 1.18, 5], near: 0.1, far: 60 }}
            dpr={[1, 1.5]}
            frameloop="demand"
            gl={{ alpha: true, antialias: true }}
            onCreated={(state) => {
              invalidate.current = state.invalidate;
              state.gl.domElement.addEventListener("webglcontextlost", onLost, { once: true });
            }}
          >
            <Orbit controls={controls} rear={rear} onRotate={() => setView(null)} />
            <Studio />
            <primitive object={scene} />
          </Canvas>
        </div>
      </div>
      <ModelControls paint={paint} view={view} setPaint={setPaint} preset={preset} zoom={zoom} />
    </>
  );
}
