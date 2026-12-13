import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import * as THREE from "three";

type Monkey3DProps = {
  turnX: MotionValue<number>;
  turnY: MotionValue<number>;
  lookX: MotionValue<number>;
  lookY: MotionValue<number>;
  reduce: boolean;
};

type Vec3 = [number, number, number];

export function Monkey3D({ turnX, turnY, lookX, lookY, reduce }: Monkey3DProps) {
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
    camera.position.set(0, 0.12, 7.2);
    camera.lookAt(0, 0.02, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xffe2b8, 3.1);
    key.position.set(-3, 4, 5);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x9bdcff, 1.1);
    fill.position.set(4, 1.5, 3);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xff1694, 2);
    rim.position.set(-4, 0.5, -3);
    scene.add(rim);

    const gradientMap = new THREE.DataTexture(new Uint8Array([48, 118, 196, 255]), 4, 1, THREE.RedFormat);
    gradientMap.minFilter = THREE.NearestFilter;
    gradientMap.magFilter = THREE.NearestFilter;
    gradientMap.generateMipmaps = false;
    gradientMap.needsUpdate = true;

    const toon = (color: number) => new THREE.MeshToonMaterial({ color, gradientMap });
    const fur = toon(0x5a392a);
    const furDark = toon(0x2a1a14);
    const furWarm = toon(0x7a503a);
    const face = toon(0xe3a574);
    const muzzle = toon(0xffd3a8);
    const nose = toon(0x8d4f35);
    const hoodie = toon(0x14101a);
    const collar = toon(0xff1694);
    const gold = toon(0xf6c95f);
    const outline = new THREE.MeshBasicMaterial({ color: 0x080508, side: THREE.BackSide });
    const eyeWhite = new THREE.MeshBasicMaterial({ color: 0xfff8ec });
    const iris = new THREE.MeshBasicMaterial({ color: 0xe39a2f });
    const pupil = new THREE.MeshBasicMaterial({ color: 0x090607 });
    const catchlight = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const addPart = (
      parent: THREE.Object3D,
      geometry: THREE.BufferGeometry,
      material: THREE.Material,
      position: Vec3,
      scale: Vec3,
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
    head.position.y = 0.18;
    mascot.add(head);

    addPart(body, new THREE.SphereGeometry(1, 48, 32), hoodie, [0, -1.12, -0.18], [1.55, 0.55, 0.82], 0.018);
    addPart(body, new THREE.CylinderGeometry(0.62, 1, 0.75, 40), hoodie, [0, -0.92, -0.02], [1, 1, 1], 0.018);
    addPart(body, new THREE.CylinderGeometry(0.28, 0.34, 0.4, 32), fur, [0, -0.58, 0.01], [1, 1, 1], 0.03);

    const collarGroup = new THREE.Group();
    collarGroup.position.set(0, -0.48, 0.05);
    collarGroup.rotation.x = Math.PI / 2;
    body.add(collarGroup);
    addPart(collarGroup, new THREE.TorusGeometry(0.43, 0.075, 16, 48), collar, [0, 0, 0], [1.06, 0.94, 1], 0.03);

    const chainCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.32, -0.52, 0.7),
      new THREE.Vector3(0, -0.8, 0.82),
      new THREE.Vector3(0.32, -0.52, 0.7),
    ]);
    body.add(new THREE.Mesh(new THREE.TubeGeometry(chainCurve, 24, 0.018, 8, false), gold));
    const pendant = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), gold);
    pendant.position.set(0, -0.84, 0.84);
    body.add(pendant);

    for (const side of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.36, 32, 24), fur, [side * 0.93, 0.34, -0.08], [0.58, 1, 0.78], 0.035);
      addPart(head, new THREE.SphereGeometry(0.23, 28, 20), face, [side * 1, 0.34, 0.16], [0.42, 0.72, 0.3], 0.03);
    }

    const earring = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.02, 10, 24), gold);
    earring.position.set(1.06, -0.08, 0.2);
    earring.rotation.y = 0.2;
    head.add(earring);

    addPart(head, new THREE.SphereGeometry(0.95, 56, 40), fur, [0, 0.28, 0], [1.08, 1.02, 0.94], 0.04);
    addPart(head, new THREE.SphereGeometry(0.78, 56, 40), face, [0, 0.26, 0.62], [0.92, 0.95, 0.42], 0.035);
    addPart(head, new THREE.SphereGeometry(0.42, 40, 28), muzzle, [0, -0.05, 0.94], [1.05, 0.72, 0.55], 0.035);
    addPart(head, new THREE.SphereGeometry(0.15, 28, 20), nose, [0, 0.02, 1.14], [1.4, 0.55, 0.6], 0.04);

    for (const side of [-1, 1]) {
      addPart(head, new THREE.SphereGeometry(0.028, 16, 12), pupil, [side * 0.07, -0.005, 1.215], [1, 0.7, 0.4], 0);
      addPart(head, new THREE.SphereGeometry(0.2, 20, 16), furWarm, [side * 0.7, 0.12, 0.62], [0.5, 1.1, 0.4], 0.04, [0, 0, side * 0.2]);
    }

    const mouthCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.18, -0.17, 1.17),
      new THREE.Vector3(0, -0.25, 1.215),
      new THREE.Vector3(0.18, -0.17, 1.17),
    );
    head.add(new THREE.Mesh(new THREE.TubeGeometry(mouthCurve, 24, 0.016, 8, false), pupil));

    const socketGeometry = new THREE.SphereGeometry(0.24, 32, 24);
    const eyeGeometry = new THREE.SphereGeometry(0.22, 40, 28);
    const irisGeometry = new THREE.SphereGeometry(0.12, 32, 24);
    const pupilGeometry = new THREE.SphereGeometry(0.056, 24, 18);
    const catchGeometry = new THREE.SphereGeometry(0.024, 16, 12);

    for (const side of [-1, 1]) {
      addPart(head, socketGeometry, furDark, [side * 0.3, 0.42, 0.92], [1, 0.95, 0.32], 0.02);
      addPart(head, eyeGeometry, eyeWhite, [side * 0.3, 0.42, 0.99], [1, 0.9, 0.5], 0.03);
    }

    const gazeLeft = new THREE.Group();
    gazeLeft.position.set(-0.3, 0.42, 0.99);
    const gazeRight = new THREE.Group();
    gazeRight.position.set(0.3, 0.42, 0.99);
    head.add(gazeLeft, gazeRight);

    for (const gaze of [gazeLeft, gazeRight]) {
      const irisMesh = new THREE.Mesh(irisGeometry, iris);
      irisMesh.position.z = 0.13;
      irisMesh.scale.z = 0.4;
      gaze.add(irisMesh);

      const pupilMesh = new THREE.Mesh(pupilGeometry, pupil);
      pupilMesh.position.z = 0.17;
      pupilMesh.scale.z = 0.32;
      gaze.add(pupilMesh);

      const glint = new THREE.Mesh(catchGeometry, catchlight);
      glint.position.set(0.038, 0.038, 0.19);
      glint.scale.z = 0.7;
      gaze.add(glint);
    }

    const browGeometry = new THREE.CapsuleGeometry(0.055, 0.28, 6, 12);
    for (const side of [-1, 1]) {
      addPart(head, browGeometry, fur, [side * 0.3, 0.68, 0.94], [1, 1, 0.8], 0.04, [0, 0, side * -0.16]);
    }

    const tuftGeometry = new THREE.SphereGeometry(0.18, 24, 18);
    const tufts: Array<[Vec3, Vec3, Vec3]> = [
      [[0, 1.18, 0.12], [0.65, 1.15, 0.55], [-0.1, 0.15, 0]],
      [[-0.22, 1.12, 0.18], [0.6, 1.1, 0.55], [-0.5, -0.1, 0]],
      [[0.22, 1.1, 0.2], [0.6, 1.1, 0.55], [0.5, 0.1, 0]],
      [[0.38, 0.98, 0.16], [0.55, 1, 0.5], [0.7, 0.2, 0]],
    ];
    for (const [position, scale, rotation] of tufts) {
      addPart(head, tuftGeometry, furWarm, position, scale, 0.04, rotation);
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
      const idleYaw = reduce ? 0 : Math.sin(time * 0.56) * 0.045;
      const idlePitch = reduce ? 0 : Math.sin(time * 0.82 + 0.7) * 0.024;
      const idleRoll = reduce ? 0 : Math.sin(time * 0.42) * 0.014;

      head.rotation.y += (targetYaw + idleYaw - head.rotation.y) * 0.1;
      head.rotation.x += (targetPitch + idlePitch - head.rotation.x) * 0.1;
      head.rotation.z += (idleRoll - head.rotation.z) * 0.08;
      head.position.x = reduce ? 0 : Math.sin(time * 0.44) * 0.014;
      head.position.y = 0.18 + (reduce ? 0 : Math.sin(time * 0.78) * 0.01);

      body.rotation.y = head.rotation.y * 0.07;
      body.rotation.x = head.rotation.x * 0.02;
      body.position.x = head.position.x * 0.35;

      const gazeX = THREE.MathUtils.clamp(targetLookX * 0.032, -0.032, 0.032);
      const gazeY = THREE.MathUtils.clamp(-targetLookY * 0.022, -0.022, 0.022);
      gazeLeft.position.set(-0.3 + gazeX, 0.42 + gazeY, 0.99);
      gazeRight.position.set(0.3 + gazeX, 0.42 + gazeY, 0.99);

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

  return <canvas ref={canvasRef} className="intro-monkey-canvas" role="img" aria-label="3D monkey mascot" />;
}
