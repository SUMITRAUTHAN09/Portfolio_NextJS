"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const Iceberg3DBackground = () => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const meshRef = useRef(null);

  const mouseRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });

  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      70,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 2.5;
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Load iceberg texture from /public
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(
      "/iceberg.webp",
      () => {
        setImageLoaded(true);
        renderer.render(scene, camera);
      },
      undefined,
      (error) => console.error("Texture Load Error:", error)
    );

    // Geometry
    const geometry = new THREE.PlaneGeometry(5, 4, 32, 32);

    // Material
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      side: THREE.DoubleSide,
    });

    // Mesh
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    meshRef.current = mesh;

    // Mouse movement listener
    const handleMouseMove = (event) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;

      targetRotationRef.current.y = mouseRef.current.x * 0.15;
      targetRotationRef.current.x = mouseRef.current.y * 0.15;
    };

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      if (meshRef.current) {
        // Smooth rotation
        meshRef.current.rotation.x +=
          (targetRotationRef.current.x - meshRef.current.rotation.x) * 0.05;
        meshRef.current.rotation.y +=
          (targetRotationRef.current.y - meshRef.current.rotation.y) * 0.05;

        // Floating animation
        meshRef.current.position.y = Math.sin(Date.now() * 0.0005) * 0.15;

        // Gentle scaling
        const scale = 1 + Math.sin(Date.now() * 0.001) * 0.02;
        meshRef.current.scale.set(scale, scale, scale);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle screen resize
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", handleMouseMove);

      if (renderer && renderer.domElement && containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }

      if (meshRef.current) {
        meshRef.current.geometry.dispose();
        meshRef.current.material.dispose();
        meshRef.current.material.map?.dispose();
      }

      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-sky-300 via-cyan-400 to-blue-900">
      <div ref={containerRef} className="absolute inset-0" />

      {!imageLoaded && (
        <div className="absolute inset-0 flex items-center justify-center text-white text-2xl">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white mx-auto mb-4"></div>
            Loading iceberg...
          </div>
        </div>
      )}

      <div className="relative z-10 flex items-center justify-center h-full pointer-events-none">
        <div className="text-center text-white p-8 bg-black/10 backdrop-blur-sm rounded-2xl">
          <h1 className="text-6xl font-bold mb-4 drop-shadow-lg">
            The Iceberg
          </h1>
          <p className="text-xl drop-shadow-md">Move your mouse to explore</p>
        </div>
      </div>
    </div>
  );
};

export default Iceberg3DBackground;
