import { useRef, useEffect } from "react";
import * as THREE from "three";

interface StreamLine {
  mesh: THREE.Line;
  speed: number;
  dashOffset: number;
  dead: boolean;
}

const COLORS = ["#00f0ff", "#0066cc", "#ffffff", "#00f0ff"];

function spawnLine(
  scene: THREE.Scene,
  width: number,
  height: number,
  layerIdx: number
): StreamLine {
  const y0 = (Math.random() - 0.5) * 2.4;
  const y1 = (Math.random() - 0.5) * 0.8;
  const y2 = (Math.random() - 0.5) * 0.8;

  const points = [
    new THREE.Vector3(1.2, y0, 0),
    new THREE.Vector3(0, y0 + y1, 0),
    new THREE.Vector3(-1.2, y0 + y2, 0),
  ];

  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const color = COLORS[layerIdx % COLORS.length];

  const material = new THREE.LineBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity: 0.6,
    linewidth: 1,
  });

  const mesh = new THREE.Line(geometry, material);
  mesh.position.x = width * 0.006;
  mesh.position.y = -((height * 0.005) * Math.random());

  scene.add(mesh);

  const speed = 0.004 + layerIdx * 0.001;

  return { mesh, speed, dashOffset: 0, dead: false };
}

export default function ParticleStream() {
  const containerRef = useRef<HTMLDivElement>(null);
  const initRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || initRef.current) return;
    initRef.current = true;

    const width = container.offsetWidth;
    const height = container.offsetHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050508);

    const camera = new THREE.PerspectiveCamera(50, width / height, 1, 1000);
    camera.position.set(0, 0, 1);

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Bloom-like glow using additive blending and multiple passes
    const spawners: StreamLine[][] = [[], [], [], []];

    const clock = new THREE.Clock();
    let raf = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);

      // Spawn lines
      for (let i = 0; i < 4; i++) {
        if (spawners[i].length < 8 && Math.random() < 0.15) {
          spawners[i].push(spawnLine(scene, width, height, i));
        }
      }

      // Update lines
      for (const layer of spawners) {
        for (const line of layer) {
          if (line.dead) continue;
          line.mesh.position.x -= delta * line.speed;
          line.dashOffset -= delta * 0.0005;

          const mat = line.mesh.material as THREE.LineBasicMaterial;
          const isOffscreen = line.mesh.position.x <= -(width * 0.006);
          if (isOffscreen) {
            mat.opacity -= delta * 2;
            if (mat.opacity <= 0) {
              line.dead = true;
              scene.remove(line.mesh);
              mat.dispose();
              line.mesh.geometry.dispose();
            }
          }
        }
      }

      // Clean up dead lines
      for (let i = 0; i < 4; i++) {
        spawners[i] = spawners[i].filter((l) => !l.dead);
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0"
      style={{ zIndex: 0 }}
    />
  );
}
