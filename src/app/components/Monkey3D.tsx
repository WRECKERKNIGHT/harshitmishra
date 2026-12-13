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

function makeFurTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 900; i += 1) {
    const value = 70 + Math.floor(Math.random() * 120);
    ctx.strokeStyle = `rgba(${value}, ${value}, ${value}, 0.42)`;
    ctx.lineWidth = 1;
    const x = Math.random() * 128;
    const y = Math.random() * 128;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.random() * 2 - 1, y + 2 + Math.random() * 4);
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

function makeEnvironment() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const gradient = ctx.createLinearGradient(0, 0, 0, 256);
  gradient.addColorStop(0, "#ffe0b8");
  gradient.addColorStop(0.32, "#9bd7ff");
  gradient.addColorStop(0.62, "#ff7dc3");
  gradient.addColorStop(1, "#15101d");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.beginPath();
  ctx.arc(112, 54, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(56, 182, 255, 0.75)";
  ctx.beginPath();
  ctx.arc(390, 96, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 22, 148, 0.58)";
  ctx.beginPath();
  ctx.arc(260, 184, 64, 0, Math.PI * 2);
  ctx.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 100);
    camera.position.set(0, 0.2, 7.4);
    camera.lookAt(0, 0.03, 0);

    const envTexture = makeEnvironment();
    if (envTexture) {
      scene.environment = envTexture;
      scene.environmentIntensity = 0.95;
    }

    const ambient = new THREE.AmbientLight(0xffffff, 0.48);
    scene.add(ambient);
    const hemi = new THREE.HemisphereLight(0xfff0ce, 0x140b08, 0.72);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffd2a4, 3.4);
    key.position.set(-3.2, 4.5, 5.5);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xffc58d, 1.2);
    fill.position.set(2.8, -1.4, 4.2);
    scene.add(fill);
    const blueRim = new THREE.DirectionalLight(0x38b6ff, 2.9);
    blueRim.position.set(4.6, 1.8, 2.4);
    scene.add(blueRim);
    const pinkRim = new THREE.DirectionalLight(0xff1694, 1.55);
    pinkRim.position.set(-4.4, 0.6, 2.2);
    scene.add(pinkRim);
    const point = new THREE.PointLight(0xffd6a1, 9, 9, 2);
    point.position.set(0, -0.8, 4.2);
    scene.add(point);

    const furTexture = makeFurTexture();
    if (furTexture) {
      furTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    }

    const fur = new THREE.MeshPhysicalMaterial({
      color: 0x3b261d,
      roughness: 0.88,
      metalness: 0.02,
      sheen: 0.55,
      sheenColor: new THREE.Color(0xc1845f),
      sheenRoughness: 0.82,
      bumpMap: furTexture ?? undefined,
      bumpScale: 0.012,
    });
    const furDark = new THREE.MeshPhysicalMaterial({
      color: 0x1b110d,
      roughness: 0.93,
      sheen: 0.28,
      sheenColor: new THREE.Color(0x8b5a43),
      sheenRoughness: 0.86,
      bumpMap: furTexture ?? undefined,
      bumpScale: 0.009,
    });
    const furWarm = new THREE.MeshPhysicalMaterial({
      color: 0x6b4a3a,
      roughness: 0.9,
      sheen: 0.5,
      sheenColor: new THREE.Color(0xd6a17a),
      sheenRoughness: 0.8,
      bumpMap: furTexture ?? undefined,
      bumpScale: 0.01,
    });
    const face = new THREE.MeshPhysicalMaterial({
      color: 0xd3996c,
      roughness: 0.67,
      sheen: 0.2,
      sheenColor: new THREE.Color(0xffdfc0),
      sheenRoughness: 0.72,
      clearcoat: 0.1,
      clearcoatRoughness: 0.75,
    });
    const muzzle = new THREE.MeshPhysicalMaterial({
      color: 0xf0c49a,
      roughness: 0.61,
      sheen: 0.22,
      sheenColor: new THREE.Color(0xffead5),
      sheenRoughness: 0.7,
      clearcoat: 0.12,
      clearcoatRoughness: 0.7,
    });
    const eyeWhite = new THREE.MeshPhysicalMaterial({
      color: 0xfff8ed,
      roughness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    });
    const iris = new THREE.MeshPhysicalMaterial({
      color: 0xdb9a35,
      roughness: 0.18,
      metalness: 0.08,
      emissive: 0x4a2300,
      emissiveIntensity: 0.32,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    });
    const pupil = new THREE.MeshStandardMaterial({ color: 0x080506, roughness: 0.14 });
    const catchlight = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const nose = new THREE.MeshPhysicalMaterial({
      color: 0x8e5538,
      roughness: 0.4,
      clearcoat: 0.4,
      clearcoatRoughness: 0.32,
    });
    const mouth = new THREE.MeshStandardMaterial({ color: 0x4e281b, roughness: 0.7 });
    const hoodie = new THREE.MeshPhysicalMaterial({
      color: 0x0d0a10,
      roughness: 0.79,
      sheen: 0.25,
      sheenColor: new THREE.Color(0x4a3158),
      sheenRoughness: 0.8,
    });
    const collar = new THREE.MeshPhysicalMaterial({
      color: 0xff1694,
      roughness: 0.38,
      clearcoat: 0.45,
      clearcoatRoughness: 0.24,
    });
    const gold = new THREE.MeshStandardMaterial({
      color: 0xf3c96b,
      metalness: 0.95,
      roughness: 0.18,
    });

    const body = new THREE.Group();
    scene.add(body);

    const shoulders = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), hoodie);
    shoulders.position.set(0, -1.75, -0.2);
    shoulders.scale.set(1.72, 0.9, 0.96);
    body.add(shoulders);

    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 1.14, 1.38, 40), hoodie);
    chest.position.set(0, -1.12, -0.02);
    body.add(chest);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.44, 0.58, 32), fur);
    neck.position.set(0, -0.84, 0.01);
    body.add(neck);

    const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.085, 16, 48), collar);
    collarRing.rotation.x = Math.PI / 2;
    collarRing.position.set(0, -0.71, 0.02);
    collarRing.scale.set(1.08, 0.94, 1);
    body.add(collarRing);

    const head = new THREE.Group();
    head.position.set(0, 0.18, 0);
    scene.add(head);

    const earGeometry = new THREE.SphereGeometry(0.42, 40, 28);
    const innerEarGeometry = new THREE.SphereGeometry(0.27, 36, 24);
    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(earGeometry, fur);
      ear.position.set(side * 1.04, 0.24, -0.08);
      ear.scale.set(0.55, 1.05, 0.8);
      ear.rotation.z = side * -0.08;
      head.add(ear);

      const innerEar = new THREE.Mesh(innerEarGeometry, face);
      innerEar.position.set(side * 1.14, 0.24, 0.24);
      innerEar.scale.set(0.34, 0.7, 0.24);
      innerEar.rotation.z = side * -0.08;
      head.add(innerEar);
    }

    const earring = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.022, 10, 24), gold);
    earring.position.set(1.22, -0.13, 0.16);
    earring.rotation.y = 0.2;
    head.add(earring);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(1.12, 64, 48), fur);
    skull.position.set(0, 0.12, 0);
    skull.scale.set(1, 1.05, 0.92);
    head.add(skull);

    const faceMask = new THREE.Mesh(new THREE.SphereGeometry(0.9, 64, 48), face);
    faceMask.position.set(0, 0.08, 0.62);
    faceMask.scale.set(0.92, 1.05, 0.48);
    head.add(faceMask);

    const faceRim = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.055, 16, 64), furDark);
    faceRim.position.set(0, 0.08, 0.72);
    faceRim.scale.set(0.95, 1.08, 1);
    head.add(faceRim);

    const quiffGeometry = new THREE.SphereGeometry(0.2, 24, 18);
    const quiff = [
      [0.02, 1.22, 0.12, -0.18, 0.12],
      [-0.2, 1.14, 0.18, -0.5, -0.18],
      [0.26, 1.12, 0.2, 0.46, 0.2],
      [0.4, 1.02, 0.24, 0.7, 0.26],
    ] as const;
    for (const [x, y, z, rz, rx] of quiff) {
      const tuft = new THREE.Mesh(quiffGeometry, furWarm);
      tuft.position.set(x, y, z);
      tuft.scale.set(0.62, 1.18, 0.56);
      tuft.rotation.z = rz;
      tuft.rotation.x = rx;
      head.add(tuft);
    }

    const socketGeometry = new THREE.SphereGeometry(0.24, 32, 24);
    const eyeGeometry = new THREE.SphereGeometry(0.19, 40, 28);
    const irisGeometry = new THREE.SphereGeometry(0.105, 32, 24);
    const pupilGeometry = new THREE.SphereGeometry(0.052, 24, 18);
    const catchGeometry = new THREE.SphereGeometry(0.022, 16, 12);
    for (const side of [-1, 1]) {
      const socket = new THREE.Mesh(socketGeometry, furDark);
      socket.position.set(side * 0.34, 0.24, 0.94);
      socket.scale.set(1, 0.88, 0.34);
      head.add(socket);

      const white = new THREE.Mesh(eyeGeometry, eyeWhite);
      white.position.set(side * 0.34, 0.24, 1.02);
      white.scale.set(1, 0.88, 0.52);
      head.add(white);
    }

    const gazeLeft = new THREE.Group();
    gazeLeft.position.set(-0.34, 0.24, 1.02);
    const gazeRight = new THREE.Group();
    gazeRight.position.set(0.34, 0.24, 1.02);
    head.add(gazeLeft, gazeRight);

    for (const gaze of [gazeLeft, gazeRight]) {
      const irisMesh = new THREE.Mesh(irisGeometry, iris);
      irisMesh.position.z = 0.105;
      irisMesh.scale.z = 0.38;
      gaze.add(irisMesh);

      const pupilMesh = new THREE.Mesh(pupilGeometry, pupil);
      pupilMesh.position.z = 0.145;
      pupilMesh.scale.z = 0.3;
      gaze.add(pupilMesh);

      const glint = new THREE.Mesh(catchGeometry, catchlight);
      glint.position.set(0.035, 0.035, 0.172);
      glint.scale.z = 0.7;
      gaze.add(glint);
    }

    const browGeometry = new THREE.CapsuleGeometry(0.065, 0.34, 6, 12);
    for (const side of [-1, 1]) {
      const brow = new THREE.Mesh(browGeometry, fur);
      brow.position.set(side * 0.34, 0.5, 0.94);
      brow.rotation.z = side * -0.18;
      brow.rotation.x = 0.1;
      head.add(brow);
    }

    const muzzleMesh = new THREE.Mesh(new THREE.SphereGeometry(0.5, 48, 32), muzzle);
    muzzleMesh.position.set(0, -0.26, 0.98);
    muzzleMesh.scale.set(1.08, 0.68, 0.54);
    head.add(muzzleMesh);

    const noseMesh = new THREE.Mesh(new THREE.SphereGeometry(0.19, 32, 24), nose);
    noseMesh.position.set(0, -0.12, 1.2);
    noseMesh.scale.set(1.35, 0.58, 0.55);
    head.add(noseMesh);

    const nostrilGeometry = new THREE.SphereGeometry(0.032, 20, 14);
    for (const side of [-1, 1]) {
      const nostril = new THREE.Mesh(nostrilGeometry, pupil);
      nostril.position.set(side * 0.09, -0.13, 1.31);
      nostril.scale.set(1, 0.7, 0.4);
      head.add(nostril);
    }

    const mouthCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.22, -0.34, 1.26),
      new THREE.Vector3(0, -0.43, 1.33),
      new THREE.Vector3(0.22, -0.34, 1.26),
    );
    const mouthMesh = new THREE.Mesh(new THREE.TubeGeometry(mouthCurve, 24, 0.018, 8, false), mouth);
    head.add(mouthMesh);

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

    const clock = new THREE.Clock();
    let raf = 0;

    const render = () => {
      raf = window.requestAnimationFrame(render);
      if (!visible) return;
      const time = clock.getElapsedTime();
      const idleYaw = reduce ? 0 : Math.sin(time * 0.56) * 0.045;
      const idlePitch = reduce ? 0 : Math.sin(time * 0.82 + 0.7) * 0.024;
      const idleRoll = reduce ? 0 : Math.sin(time * 0.42) * 0.014;

      head.rotation.y += (targetYaw + idleYaw - head.rotation.y) * 0.1;
      head.rotation.x += (targetPitch + idlePitch - head.rotation.x) * 0.1;
      head.rotation.z += (idleRoll - head.rotation.z) * 0.08;
      head.position.x = reduce ? 0 : Math.sin(time * 0.44) * 0.016;
      head.position.y = 0.18 + (reduce ? 0 : Math.sin(time * 0.78) * 0.012);

      body.rotation.y = head.rotation.y * 0.08;
      body.rotation.x = head.rotation.x * 0.025;
      body.position.x = head.position.x * 0.35;

      const gazeX = THREE.MathUtils.clamp(targetLookX * 0.035, -0.035, 0.035);
      const gazeY = THREE.MathUtils.clamp(-targetLookY * 0.025, -0.025, 0.025);
      gazeLeft.position.set(-0.34 + gazeX, 0.24 + gazeY, 1.02);
      gazeRight.position.set(0.34 + gazeX, 0.24 + gazeY, 1.02);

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
      furTexture?.dispose();
      envTexture?.dispose();
      renderer.dispose();
    };
  }, [lookX, lookY, reduce, turnX, turnY]);

  return <canvas ref={canvasRef} className="intro-monkey-canvas" role="img" aria-label="3D monkey mascot" />;
}
