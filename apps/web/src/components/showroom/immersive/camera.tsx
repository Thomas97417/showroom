import { CameraControls, CameraControlsImpl } from "@react-three/drei/core/CameraControls.js";
import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, type RefObject } from "react";
import { MathUtils, PerspectiveCamera } from "three";

export type Controls = CameraControls;
export type View = "front" | "side" | "rear";

const angles = { front: 48, side: 90, rear: 132 };
const distance = 8.5;
const { ROTATE, OFFSET, ZOOM, TOUCH_ROTATE, TOUCH_ZOOM_OFFSET, NONE } = CameraControlsImpl.ACTION;

export function frameCar(camera: Controls, view: View, animate: boolean) {
  const azimuth = MathUtils.degToRad(angles[view]);
  camera.normalizeRotations();
  void camera.setLookAt(
    distance * Math.sin(azimuth),
    1.1,
    distance * Math.cos(azimuth),
    0,
    0.72,
    0,
    animate,
  );
  void camera.setFocalOffset(0, 0, 0, animate);
  void camera.zoomTo(1, animate);
}

type OrbitProps = {
  controls: RefObject<Controls | null>;
  rear: boolean;
  onRotate: () => void;
};

export function Orbit({ controls, rear, onRotate }: OrbitProps) {
  useLayoutEffect(() => {
    if (controls.current) frameCar(controls.current, rear ? "rear" : "front", false);
  }, [controls, rear]);

  useFrame(({ camera }) => {
    if (!(camera instanceof PerspectiveCamera) || !controls.current) return;
    const { polarAngle, azimuthAngle } = controls.current;
    // A view from above needs room for the length of the car, even in landscape.
    const elevation = Math.max(0, Math.cos(polarAngle) - 0.05);
    const halfWidth = camera.aspect < 1 ? 2.75 : 3;
    const halfHeight = Math.max(1.6 + 2.2 * elevation, halfWidth / camera.aspect);
    camera.fov = MathUtils.radToDeg(2 * Math.atan(halfHeight / distance));
    // Compensate for perspective at three-quarter angles without moving the orbit pivot.
    const shift = -0.22 * Math.sin(2 * azimuthAngle) * Math.sin(polarAngle);
    camera.filmOffset = (shift * camera.getFilmWidth()) / distance;
    camera.updateProjectionMatrix();
  });

  return (
    <CameraControls
      ref={controls}
      mouseButtons={{ left: ROTATE, right: OFFSET, middle: ZOOM, wheel: ZOOM }}
      touches={{ one: TOUCH_ROTATE, two: TOUCH_ZOOM_OFFSET, three: NONE }}
      minPolarAngle={0.15}
      maxPolarAngle={Math.PI / 2 + 0.04}
      minZoom={0.72}
      maxZoom={3.5}
      smoothTime={0.35}
      draggingSmoothTime={0.1}
      onControlStart={onRotate}
    />
  );
}
