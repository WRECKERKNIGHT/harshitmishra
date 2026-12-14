import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import * as THREE from "three";

type Robot3DProps = {
  turnX: MotionValue<number>;
  turnY: MotionValue<number>;
  lookX: MotionValue<number>;
  lookY: MotionValue<number>;
  reduce: boolean;
};

type Vec3 = [number, number, number];

export function Robot3D({ turnX, turnY, lookX, lookY, reduce }: Robot3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        premultipliedAlpha: false,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    camera.position.set(0, 0.1, 7.4);
    camera.lookAt(0, 0.02, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.62));
    const key = new THREE.DirectionalLight(0xfff1d6, 2.9);
    key.position.set(-3.5, 4.5, 5);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x87d8ff, 1.15);
    fill.position.set(4, 1.2, 3.2);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xff1694, 1.8);
    rim.position.set(-4, 0.6, -3.5);
    scene.add(rim);

    const gradientMap = new THREE.DataTexture(new Uint8Array([52, 126, 204, 255]), 4, 1, THREE.RedFormat);
    gradientMap.minFilter = THREE.NearestFilter;
    gradientMap.magFilter = THREE.NearestFilter;
    gradientMap.generateMipmaps = false;
    gradientMap.needsUpdate = true;

    const toon = (color: number) => new THREE.MeshToonMaterial({ color, gradientMap });
    const shell = toon(0xd7dde3);
    const shellDark = toon(0x8e99a6);
    const shellDeep = toon(0x3b434d);
    const screen = toon(0x11161d);
    const hoodie = toon(0x14101a);
    const collar = toon(0xff1694);
    const accent = toon(0xffde47);
    const cyan = new THREE.MeshBasicMaterial({ color: 0x76f7ff });
    const cyanDim = new THREE.MeshBasicMaterial({ color: 0x1b6f7a });
    const white = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const outline = new THREE.MeshBasicMaterial({ color: 0x080508, side: THREE.BackSide });

    const addPart = (
      parent: THREE.Object3D,
      geometry: THREE.BufferGeometry,
      material: THREE.Material,
      position: Vec3,
      scale: Vec3 = [1, 1, 1],
      outlineScale = 0.035,
      rotation: Vec3 = [0, 0, 0],
    ) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(position[0], position[1], position[2]);
      mesh.scale.set(scale[0], scale[1], scale[2]);
      mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
      parent.add(mesh);

      if (outlineScale > 0) {
        const line = new THREE.Mesh(geometry, outline);
        line.position.copy(mesh.position);
        line.scale.copy(mesh.scale).multiplyScalar(1 + outlineScale);
        line.rotation.copy(mesh.rotation);
        parent.add(line);
      }

      return mesh;
    };

    const mascot = new THREE.Group();
    scene.add(mascot);

    const body = new THREE.Group();
    mascot.add(body);

    const head = new THREE.Group();
    head.position.y = 0.28;
    mascot.add(head);

    addPart(body, new THREE.BoxGeometry(2.1, 0.72, 1.2, 2, 2, 2), hoodie, [0, -1.12, -0.12], [1, 1, 1], 0.02);
    addPart(body, new THREE.BoxGeometry(1.2, 0.72, 0.95, 2, 2, 2), hoodie, [0, -0.92, -0.02], [1, 1, 1], 0.02);
    addPart(body, new THREE.CylinderGeometry(0.32, 0.4, 0.34, 20), shellDeep, [0, -0.56, 0.04], [1, 1, 1], 0.03);

    const collarGroup = new THREE.Group();
    collarGroup.position.set(0, -0.48, 0.1);
    collarGroup.rotation.x = Math.PI / 2;
    body.add(collarGroup);
    addPart(collarGroup, new THREE.TorusGeometry(0.42, 0.075, 14, 40), collar, [0, 0, 0], [1.08, 0.95, 1], 0.03);

    const chainCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.28, -0.5, 0.72),
      new THREE.Vector3(0, -0.78, 0.82),
      new THREE.Vector3(0.28, -0.5, 0.72),
    ]);
    body.add(new THREE.Mesh(new THREE.TubeGeometry(chainCurve, 20, 0.02, 8, false), accent));
    const pendant = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.04), accent);
    pendant.position.set(0, -0.8, 0.84);
    pendant.rotation.z = Math.PI / 4;
    body.add(pendant);

    addPart(head, new THREE.BoxGeometry(2.15, 1.45, 1.18, 2, 2, 2), shell, [0, 0.28, 0], [1, 1, 1], 0.03);
    addPart(head, new THREE.BoxGeometry(1.96, 1.2, 0.14, 1, 1, 1), screen, [0, 0.2, 0.58], [1, 1, 1], 0.02);
    addPart(head, new THREE.BoxGeometry(1.98, 0.16, 0.2, 1, 1, 1), shellDark, [0, 0.96, 0.44], [1, 1, 1], 0.03);
    addPart(head, new THREE.BoxGeometry(1.98, 0.16, 0.2, 1, 1, 1), shellDark, [0, -0.52, 0.44], [1, 1, 1], 0.03);

    for (const side of [-1, 1]) {
      addPart(head, new THREE.CylinderGeometry(0.2, 0.2, 0.24, 18), shellDark, [side * 1.18, 0.22, 0], [1, 1, 1], 0.035, [0, 0, Math.PI / 2]);
      addPart(head, new THREE.CylinderGeometry(0.09, 0.09, 0.08, 14), accent, [side * 1.28, 0.22, 0], [1, 1, 1], 0.04, [0, 0, Math.PI / 2]);
      addPart(head, new THREE.BoxGeometry(0.14, 0.3, 0.08, 1, 1, 1), shellDeep, [side * 0.98, -0.22, 0.6], [1, 1, 1], 0.03);
    }

    const antennaStem = addPart(head, new THREE.CylinderGeometry(0.045, 0.06, 0.42, 14), shellDeep, [0, 1.17, 0], [1, 1, 1], 0.03);
    antennaStem.position.y = 1.17;
    addPart(head, new THREE.SphereGeometry(0.11, 18, 14), accent, [0, 1.42, 0], [1, 1, 1], 0.04);

    for (const side of [-1, 1]) {
      addPart(head, new THREE.BoxGeometry(0.52, 0.1, 0.06, 1, 1, 1), shellDark, [side * 0.42, 0.54, 0.66], [1, 1, 1], 0.03, [0, 0, side * -0.08]);
    }

    const eyeGeometry = new THREE.BoxGeometry(0.44, 0.24, 0.08, 1, 1, 1);
    for (const side of [-1, 1]) {
      addPart(head, eyeGeometry, cyanDim, [side * 0.42, 0.2, 0.67], [1, 1, 1], 0.02);
    }

    const gazeLeft = new THREE.Group();
    gazeLeft.position.set(-0.42, 0.2, 0.7);
    const gazeRight = new THREE.Group();
    gazeRight.position.set(0.42, 0.2, 0.7);
    head.add(gazeLeft, gazeRight);

    for (const gaze of [gazeLeft, gazeRight]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.08), cyan);
      gaze.add(eye);
      const glint = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.02), white);
      glint.position.set(0.08, 0.04, 0.05);
      gaze.add(glint);
    }

    addPart(head, new THREE.BoxGeometry(0.62, 0.14, 0.06, 1, 1, 1), shellDark, [0, -0.12, 0.67], [1, 1, 1], 0.02);
    const mouthBars: Array<[number, number]> = [-0.18, -0.06, 0.06, 0.18];
    for (const [index, x] of mouthBars.entries()) {
      const h = index === 1 || index === 2 ? 0.08 : 0.05;
      addPart(head, new THREE.BoxGeometry(0.05, h, 0.03, 1, 1, 1), cyan, [x, -0.12, 0.71], [1, 1, 1], 0);
    }

    for (const side of [-1, 1]) {
      addPart(head, new THREE.BoxGeometry(0.12, 0.12, 0.04, 1, 1, 1), accent, [side * 0.86, -0.24, 0.64], [1, 1, 1], 0.03);
    }

    const resize = () => {
      const width = Math.max(1, canvas.clientWidth);
      const height = Math.max(1, canvas.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    let targetYaw = 0;
    let targetPitch = 0;
    let targetLookX = 0;
    let targetLookY = 0;
    const unsubscribeTurnY = turnY.on("change", (value) => {
      targetYaw = THREE.MathUtils.degToRad(value);
    });
    const unsubscribeTurnX = turnX.on("change", (value) => {
      targetPitch = THREE.MathUtils.degToRad(-value);
    });
    const unsubscribeLookX = lookX.on("change", (value) => {
      targetLookX = value;
    });
    const unsubscribeLookY = lookY.on("change", (value) => {
      targetLookY = value;
    });

    let visible = true;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.04 },
    );
    visibilityObserver.observe(canvas);

    const startedAt = performance.now();
    let raf = 0;

    const render = () => {
      raf = window.requestAnimationFrame(render);
      if (!visible) return;
      const time = (performance.now() - startedAt) / 1000;
      const idleYaw = reduce ? 0 : Math.sin(time * 0.52) * 0.04;
      const idlePitch = reduce ? 0 : Math.sin(time * 0.86 + 0.7) * 0.02;
      const idleRoll = reduce ? 0 : Math.sin(time * 0.4) * 0.012;

      head.rotation.y += (targetYaw + idleYaw - head.rotation.y) * 0.1;
      head.rotation.x += (targetPitch + idlePitch - head.rotation.x) * 0.1;
      head.rotation.z += (idleRoll - head.rotation.z) * 0.08;
      head.position.x = reduce ? 0 : Math.sin(time * 0.42) * 0.012;
      head.position.y = 0.28 + (reduce ? 0 : Math.sin(time * 0.74) * 0.01);

      body.rotation.y = head.rotation.y * 0.08;
      body.rotation.x = head.rotation.x * 0.02;
      body.position.x = head.position.x * 0.35;

      const gazeX = THREE.MathUtils.clamp(targetLookX * 0.055, -0.055, 0.055);
      const gazeY = THREE.MathUtils.clamp(-targetLookY * 0.035, -0.035, 0.035);
      gazeLeft.position.set(-0.42 + gazeX, 0.2 + gazeY, 0.7);
      gazeRight.position.set(0.42 + gazeX, 0.2 + gazeY, 0.7);

      renderer.render(scene, camera);
    };
    render();

    return () => {
      window.cancelAnimationFrame(raf);
      unsubscribeTurnY();
      unsubscribeTurnX();
      unsubscribeLookX();
      unsubscribeLookY();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          for (const material of materials) material.dispose();
        }
      });
      gradientMap.dispose();
      renderer.dispose();
    };
  }, [lookX, lookY, reduce, turnX, turnY]);

  return <canvas ref={canvasRef} className="intro-mascot-canvas" role="img" aria-label="3D robot mascot" />;
}
