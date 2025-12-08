import About from "@/components/custom/About";
import Hero from "@/components/custom/Hero";
import { useEffect, useRef } from "react";
import * as THREE from "three";

const Iceberg3D = ({ isDark = false }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    const bgColor = isDark ? 0x0a1628 : 0x87ceeb;
    scene.background = new THREE.Color(bgColor);
    scene.fog = new THREE.Fog(bgColor, 30, 80);

    // Camera with responsive FOV
    const fov = width < 768 ? 85 : 75;
    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 1000);
    const cameraDistance = width < 768 ? 25 : 20;
    camera.position.set(0, 3, cameraDistance);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 0.3 : 0.7);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(
      isDark ? 0x6699ff : 0xffffff,
      isDark ? 0.6 : 1
    );
    directionalLight.position.set(10, 15, 10);
    scene.add(directionalLight);

    const directionalLight2 = new THREE.DirectionalLight(
      isDark ? 0x334466 : 0x88ccff,
      isDark ? 0.3 : 0.5
    );
    directionalLight2.position.set(-5, -10, -5);
    scene.add(directionalLight2);

    // Sun or Moon
    const celestialGeometry = new THREE.SphereGeometry(3, 32, 32);
    const celestialMaterial = new THREE.MeshBasicMaterial({
      color: isDark ? 0xffffee : 0xffff00,
      emissive: isDark ? 0xffffee : 0xffff00,
      emissiveIntensity: isDark ? 0.8 : 1,
    });
    const celestialBody = new THREE.Mesh(celestialGeometry, celestialMaterial);
    celestialBody.position.set(-20, 25, -40);
    scene.add(celestialBody);

    // Programming languages
    const languages = [
      "JavaScript",
      "Python",
      "TypeScript",
      "React",
      "Java",
      "C++",
      "Go",
      "Rust",
      "HTML",
      "CSS",
      "Node.js",
      "SQL",
      "PHP",
      "Swift",
      "Kotlin",
    ];

    // Function to create banner with roof for language name
    const createLanguageBanner = (text) => {
      const group = new THREE.Group();

      const scaleFactor = width < 768 ? 0.7 : 1;
      const bannerWidth = (text.length * 0.5 + 1.5) * scaleFactor;
      const bannerHeight = 1.2 * scaleFactor;
      const bannerGeometry = new THREE.PlaneGeometry(bannerWidth, bannerHeight);
      const bannerMaterial = new THREE.MeshPhongMaterial({
        color: isDark ? 0xe74c3c : 0xffffff,
        side: THREE.DoubleSide,
        shininess: 50,
        emissive: isDark ? 0x8b2500 : 0xf8f9fa,
        emissiveIntensity: 0.3,
      });
      const banner = new THREE.Mesh(bannerGeometry, bannerMaterial);
      group.add(banner);

      const borderGeometry = new THREE.EdgesGeometry(bannerGeometry);
      const borderMaterial = new THREE.LineBasicMaterial({
        color: isDark ? 0xffffff : 0x2c3e50,
        linewidth: 2,
      });
      const border = new THREE.LineSegments(borderGeometry, borderMaterial);
      group.add(border);

      const roofShape = new THREE.Shape();
      roofShape.moveTo(-bannerWidth / 2, bannerHeight / 2);
      roofShape.lineTo(0, bannerHeight / 2 + 0.5 * scaleFactor);
      roofShape.lineTo(bannerWidth / 2, bannerHeight / 2);
      roofShape.lineTo(-bannerWidth / 2, bannerHeight / 2);

      const roofGeometry = new THREE.ShapeGeometry(roofShape);
      const roofMaterial = new THREE.MeshPhongMaterial({
        color: isDark ? 0xc0392b : 0xe74c3c,
        side: THREE.DoubleSide,
        emissive: isDark ? 0x8b0000 : 0xc0392b,
        emissiveIntensity: 0.2,
      });
      const roof = new THREE.Mesh(roofGeometry, roofMaterial);
      group.add(roof);

      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 256;
      const ctx = canvas.getContext("2d");

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "bold 160px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.shadowColor = isDark
        ? "rgba(0, 0, 0, 0.8)"
        : "rgba(255, 255, 255, 0.8)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 3;
      ctx.shadowOffsetY = 3;

      ctx.fillStyle = isDark ? "#ffffff" : "#2c3e50";
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);

      const texture = new THREE.CanvasTexture(canvas);
      const textMaterial = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
      });
      const textSprite = new THREE.Sprite(textMaterial);
      textSprite.scale.set(bannerWidth * 0.95, bannerHeight * 1.0, 1);
      textSprite.position.z = 0.1;
      group.add(textSprite);

      return group;
    };

    // Clouds with language banners
    const clouds = [];
    const numClouds = width < 768 ? 10 : 15;
    for (let i = 0; i < numClouds; i++) {
      const cloudGroup = new THREE.Group();

      const cloudGeometry = new THREE.SphereGeometry(
        2 + Math.random() * 2,
        10,
        10
      );
      const cloudMaterial = new THREE.MeshPhongMaterial({
        color: isDark ? 0x556677 : 0xffffff,
        transparent: true,
        opacity: isDark ? 1 : 2,
        flatShading: true,
      });
      const cloud = new THREE.Mesh(cloudGeometry, cloudMaterial);
      cloudGroup.add(cloud);

      const languageName = languages[i % languages.length];
      const banner = createLanguageBanner(languageName);
      banner.position.y = -5;
      cloudGroup.add(banner);

      cloudGroup.position.set(
        (Math.random() - 0.5) * 60,
        10 + Math.random() * 15,
        -30 - Math.random() * 30
      );
      cloudGroup.scale.set(
        1 + Math.random(),
        0.5 + Math.random() * 0.5,
        1 + Math.random()
      );
      cloudGroup.userData.speed = 0.01 + Math.random() * 0.02;
      cloudGroup.userData.bobOffset = Math.random() * Math.PI * 2;
      clouds.push(cloudGroup);
      scene.add(cloudGroup);
    }

    // Birds
    const birds = [];
    const numBirds = width < 768 ? 5 : 8;
    for (let i = 0; i < numBirds; i++) {
      const birdShape = new THREE.Shape();
      birdShape.moveTo(0, 0);
      birdShape.lineTo(-0.3, 0.15);
      birdShape.lineTo(-0.5, 0.1);
      birdShape.lineTo(0, 0);
      birdShape.lineTo(0.3, 0.15);
      birdShape.lineTo(0.5, 0.1);
      birdShape.lineTo(0, 0);

      const birdGeometry = new THREE.ShapeGeometry(birdShape);
      const birdMaterial = new THREE.MeshBasicMaterial({
        color: 0x000000,
        side: THREE.DoubleSide,
      });
      const bird = new THREE.Mesh(birdGeometry, birdMaterial);
      bird.position.set(
        (Math.random() - 0.5) * 40,
        8 + Math.random() * 10,
        -10 - Math.random() * 20
      );
      bird.userData.speed = 0.02 + Math.random() * 0.03;
      bird.userData.offset = Math.random() * Math.PI * 2;
      birds.push(bird);
      scene.add(bird);
    }

    // Water plane with wave geometry
    const waterSegments = width < 768 ? 30 : 50;
    const waterGeometry = new THREE.PlaneGeometry(
      100,
      100,
      waterSegments,
      waterSegments
    );
    const waterMaterial = new THREE.MeshStandardMaterial({
      color: isDark ? 0x5599bb : 0x70c5e0,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
      roughness: 0.05,
      metalness: 0.9,
    });
    const water = new THREE.Mesh(waterGeometry, waterMaterial);
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0;
    water.receiveShadow = true;
    scene.add(water);

    // Water level line
    const waterLineGeometry = new THREE.TorusGeometry(5, 0.08, 16, 100);
    const waterLineMaterial = new THREE.MeshPhongMaterial({
      color: isDark ? 0x4488bb : 0x5599cc,
      emissive: isDark ? 0x2244aa : 0x3377aa,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.9,
    });
    const waterLine = new THREE.Mesh(waterLineGeometry, waterLineMaterial);
    waterLine.rotation.x = Math.PI / 2;
    waterLine.position.y = 0.05;
    scene.add(waterLine);

    // Create mountain-like iceberg top
    const topGeometry = new THREE.BufferGeometry();
    const topVertices = [];
    const topSegments = 10;
    const peaks = [];

    for (let i = 0; i < topSegments; i++) {
      const angle = (i / topSegments) * Math.PI * 2;
      const radius = 2.5 + (Math.random() - 0.5) * 1;
      const height = 2 + Math.random() * 2;
      peaks.push({
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius,
        y: height,
      });
    }

    for (let i = 0; i < peaks.length; i++) {
      const curr = peaks[i];
      const next = peaks[(i + 1) % peaks.length];

      topVertices.push(0, -0.5, 0);
      topVertices.push(curr.x, -0.5, curr.z);
      topVertices.push(next.x, -0.5, next.z);

      topVertices.push(curr.x, -0.5, curr.z);
      topVertices.push(curr.x * 0.3, curr.y, curr.z * 0.3);
      topVertices.push(next.x, -0.5, next.z);

      topVertices.push(next.x, -0.5, next.z);
      topVertices.push(curr.x * 0.3, curr.y, curr.z * 0.3);
      topVertices.push(next.x * 0.3, next.y, next.z * 0.3);
    }

    topGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(topVertices, 3)
    );
    topGeometry.computeVertexNormals();

    const iceMaterial = new THREE.MeshPhongMaterial({
      color: 0xf5f9ff,
      shininess: 80,
      flatShading: true,
    });

    const icebergTop = new THREE.Mesh(topGeometry, iceMaterial);
    icebergTop.position.y = 0.5;
    scene.add(icebergTop);

    // Create iceberg bottom
    const bottomGeometry = new THREE.BufferGeometry();
    const bottomVertices = [];
    const bottomSegments = 16;
    const bottomDepth = 16;
    const layers = 12;

    for (let layer = 0; layer < layers; layer++) {
      const layerY = -(layer / layers) * bottomDepth;
      const layerRadius = 4.5 - (layer / layers) * 4.3;

      for (let i = 0; i < bottomSegments; i++) {
        const angle1 = (i / bottomSegments) * Math.PI * 2;
        const angle2 = ((i + 1) / bottomSegments) * Math.PI * 2;

        const variance = 0.4 + (layer / layers) * 2.5;
        const r1 = layerRadius + (Math.random() - 0.5) * variance;
        const r2 = layerRadius + (Math.random() - 0.5) * variance;

        const spike1 = layer > 3 ? (Math.random() - 0.3) * 1.5 : 0;
        const spike2 = layer > 3 ? (Math.random() - 0.3) * 1.5 : 0;

        const x1 = Math.cos(angle1) * (r1 + spike1);
        const z1 = Math.sin(angle1) * (r1 + spike1);
        const x2 = Math.cos(angle2) * (r2 + spike2);
        const z2 = Math.sin(angle2) * (r2 + spike2);

        if (layer < layers - 1) {
          const nextLayerY = -((layer + 1) / layers) * bottomDepth;
          const nextRadius = 4.5 - ((layer + 1) / layers) * 4.3;
          const nextVariance = 0.4 + ((layer + 1) / layers) * 2.5;
          const r3 = nextRadius + (Math.random() - 0.5) * nextVariance;
          const r4 = nextRadius + (Math.random() - 0.5) * nextVariance;

          const spike3 = layer > 2 ? (Math.random() - 0.3) * 1.5 : 0;
          const spike4 = layer > 2 ? (Math.random() - 0.3) * 1.5 : 0;

          const x3 = Math.cos(angle1) * (r3 + spike3);
          const z3 = Math.sin(angle1) * (r3 + spike3);
          const x4 = Math.cos(angle2) * (r4 + spike4);
          const z4 = Math.sin(angle2) * (r4 + spike4);

          bottomVertices.push(x1, layerY, z1);
          bottomVertices.push(x2, layerY, z2);
          bottomVertices.push(x3, nextLayerY, z3);

          bottomVertices.push(x2, layerY, z2);
          bottomVertices.push(x4, nextLayerY, z4);
          bottomVertices.push(x3, nextLayerY, z3);
        } else {
          const finalX = (Math.random() - 0.5) * 0.3;
          const finalZ = (Math.random() - 0.5) * 0.3;
          bottomVertices.push(x1, layerY, z1);
          bottomVertices.push(x2, layerY, z2);
          bottomVertices.push(finalX, -bottomDepth, finalZ);
        }
      }
    }

    bottomGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(bottomVertices, 3)
    );
    bottomGeometry.computeVertexNormals();

    const underwaterMaterial = new THREE.MeshPhongMaterial({
      color: isDark ? 0x6699bb : 0xa8d5e8,
      shininess: 40,
      flatShading: true,
      transparent: true,
      opacity: 0.88,
    });

    const icebergBottom = new THREE.Mesh(bottomGeometry, underwaterMaterial);
    icebergBottom.position.y = 0;
    scene.add(icebergBottom);

    // Animation
    let mouseX = 0;
    let mouseY = 0;
    let time = 0;

    const onMouseMove = (event) => {
      mouseX = (event.clientX / width) * 2 - 1;
      mouseY = -(event.clientY / height) * 2 + 1;
    };

    const onTouchMove = (event) => {
      if (event.touches.length > 0) {
        const touchX = event.touches[0].clientX;
        const touchY = event.touches[0].clientY;
        mouseX = (touchX / width) * 2 - 1;
        mouseY = -(touchY / height) * 2 + 1;
      }
    };

    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("touchmove", onTouchMove, { passive: true });

    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.01;

      const targetRotationY = mouseX * Math.PI * 0.1;

      icebergTop.rotation.y += (targetRotationY - icebergTop.rotation.y) * 0.02;
      icebergBottom.rotation.y +=
        (targetRotationY - icebergBottom.rotation.y) * 0.02;

      camera.position.x += (mouseX * 1 - camera.position.x) * 0.01;
      camera.position.y += (mouseY * 0.5 + 3 - camera.position.y) * 0.01;
      camera.lookAt(0, 0, 0);

      water.material.opacity = 0.35 + Math.sin(time * 0.4) * 0.05;

      const positions = waterGeometry.attributes.position;
      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);
        const wave =
          Math.sin(x * 0.2 + time * 0.8) * 0.12 +
          Math.cos(y * 0.25 + time * 0.6) * 0.1;
        positions.setZ(i, wave);
      }
      positions.needsUpdate = true;

      waterLine.position.y = Math.sin(time * 1.5) * 0.1;
      waterLine.scale.set(
        1 + Math.sin(time) * 0.02,
        1 + Math.sin(time) * 0.02,
        1
      );

      clouds.forEach((cloudGroup) => {
        cloudGroup.position.x += cloudGroup.userData.speed;
        cloudGroup.position.y +=
          Math.sin(time + cloudGroup.userData.bobOffset) * 0.01;
        if (cloudGroup.position.x > 40) cloudGroup.position.x = -40;
      });

      birds.forEach((bird) => {
        bird.position.x += bird.userData.speed;
        bird.position.y += Math.sin(time * 2 + bird.userData.offset) * 0.02;
        if (bird.position.x > 30) bird.position.x = -30;
      });

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      const newFov = newWidth < 768 ? 85 : 75;
      const newDistance = newWidth < 768 ? 25 : 20;

      camera.fov = newFov;
      camera.aspect = newWidth / newHeight;
      camera.position.z = newDistance;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [isDark]);

  return (
    <div
      className="w-full relative overflow-hidden"
      style={{
        height: "150vh",
        minHeight: "600px",
        background: isDark
          ? "linear-gradient(to bottom, #0a0e1a, #1a2540, #0a1a30)"
          : "linear-gradient(to bottom, #87ceeb, #4a9fd8, #0a3d62)",
      }}
    >
      <div ref={mountRef} className="w-full h-full" />

      <div className="absolute inset-0 z-10 w-full flex flex-col items-center pt-[180px] pb-[120px] overflow-y-auto">
        {/* Hero - 30px lower */}
        <div className="mb-8 relative ">
          <Hero isDark={isDark} />
        </div>

        {/* About - 10px higher */}
        <div className="relative ">
          <About isDark={isDark} />
        </div>
      </div>

      {/* Mode Indicator */}
      <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 text-white text-right">
        <p className="text-xs sm:text-sm opacity-75">
          {isDark ? "🌙 Night Mode" : "☀️ Day Mode"}
        </p>
      </div>
    </div>
  );
};

export default Iceberg3D;

{
  /* <div
      className="w-full relative"
      style={{
        height: "150vh",
        background: isDark
          ? "linear-gradient(to bottom, #0a0e1a, #1a2540, #0a1a30)"
          : "linear-gradient(to bottom, #87ceeb, #4a9fd8, #0a3d62)",
      }}
    >
      <div ref={mountRef} className="w-full h-full" />
      <div className="absolute top-8 left-120 text-white">
        <Hero isDark={isDark} />
      </div>

      <div className="absolute top-240 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
        <h2 className="text-6xl font-bold text-white drop-shadow-2xl opacity-90">
          <About isDark={isDark} />
        </h2>
      </div>

      <div className="absolute bottom-8 right-8 text-white text-right">
        <p className="text-sm opacity-75">
          {isDark ? "🌙 Night Mode" : "☀️ Day Mode"}
        </p>
      </div>
    </div>*/
}
