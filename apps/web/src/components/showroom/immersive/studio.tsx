import { memo, useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei/core/ContactShadows.js";
import { Environment } from "@react-three/drei/core/Environment.js";
import { Lightformer } from "@react-three/drei/core/Lightformer.js";
import { MeshReflectorMaterial } from "@react-three/drei/core/MeshReflectorMaterial.js";
import { BackSide, RepeatWrapping, TextureLoader, type Mesh } from "three";

export const concretePath = "/showroom/models/concrete.jpg";

function CeilingLight() {
  const ring = useRef<Mesh>(null);
  useFrame(({ camera }) => {
    // Don't fly through the fixture when looking down on the roof.
    if (ring.current) ring.current.visible = camera.position.y < 3.2;
  });
  return (
    <mesh ref={ring} position={[0, 2.95, 0]} rotation-x={Math.PI / 2}>
      <torusGeometry args={[3.65, 0.019, 8, 160]} />
      <meshBasicMaterial toneMapped={false} />
      <mesh>
        <torusGeometry args={[3.65, 0.06, 8, 160]} />
        <meshBasicMaterial transparent opacity={0.055} toneMapped={false} depthWrite={false} />
      </mesh>
    </mesh>
  );
}

export const Studio = memo(function Studio() {
  const concrete = useLoader(TextureLoader, concretePath);
  const uniforms = useMemo(() => {
    concrete.wrapS = concrete.wrapT = RepeatWrapping;
    concrete.repeat.set(6, 6);
    concrete.anisotropy = 4;
    return { concrete: { value: concrete } };
  }, [concrete]);

  return (
    <>
      <color attach="background" args={["#111216"]} />
      <hemisphereLight args={["#f0f3ff", "#acb4c4", 0.4]} />
      <directionalLight position={[4, 4, 3]} intensity={0.38} />
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#26262a"]} />
        <Lightformer position={[0, 5, 0]} scale={[5, 9]} intensity={0.75} />
        <mesh position-y={3} rotation-x={Math.PI / 2}>
          <ringGeometry args={[3.5, 3.61, 128]} />
          <meshBasicMaterial color={[4.5, 4.5, 4.5]} toneMapped={false} />
        </mesh>
        <Lightformer position={[0, 2, 6]} scale={[7, 0.6]} intensity={2} />
        <Lightformer position={[0, 1, -6]} scale={[7, 0.5]} intensity={2.2} />
        {[-1, 1].map((side) => (
          <group key={side}>
            <Lightformer position={[side * 5, 2, 0]} scale={[13, 0.35]} intensity={5.5} />
            <Lightformer position={[side * 4, -0.5, 0]} scale={[10, 0.45]} intensity={0.8} />
            <Lightformer position={[side * 4, 3, -5]} scale={[1.3, 4]} intensity={1.8} />
          </group>
        ))}
      </Environment>
      <CeilingLight />
      {/* Keep the ceiling in the floor reflection and the base below the floor. */}
      <mesh position-y={5.98}>
        <cylinderGeometry args={[10, 10, 12, 160]} />
        <shaderMaterial
          uniforms={uniforms}
          side={BackSide}
          vertexShader={`
            varying vec2 vUv;
            varying float vHeight;
            void main() {
              vUv = uv;
              vHeight = position.y / 12. + 0.5;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
            }
          `}
          fragmentShader={`
            uniform sampler2D concrete;
            varying vec2 vUv;
            varying float vHeight;
            void main() {
              vec2 panel = vUv * vec2(32., 3.5);
              float spot = pow(abs(cos(panel.x * 1.5708)), 3.);
              float light = exp(-pow(abs(vHeight - 0.232) * 6., 2.));
              float seam = smoothstep(0., 0.007, min(abs(fract(panel.x)-0.5), abs(fract(panel.y + 0.5)-0.5)));
              float grain = texture2D(concrete, vUv * vec2(15., 3.)).r;
              float wall = (0.07 + light * (0.095 + spot * 0.19)) * (0.84 + seam * 0.16);
              gl_FragColor = vec4(wall * (sqrt(grain) * 3.52) * vec3(0.97, 0.98, 1.01), 1.);
            }
          `}
        />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.003}>
        <planeGeometry args={[22, 22]} />
        <MeshReflectorMaterial
          resolution={512}
          map={concrete}
          blur={[1200, 360]}
          mixBlur={1.15}
          mixStrength={9}
          color="#b5b7bc"
          mirror={0.87}
          roughness={0.8}
          metalness={0.17}
        />
      </mesh>
      <ContactShadows frames={1} scale={7} far={1.4} blur={2.2} opacity={1} />
    </>
  );
});
