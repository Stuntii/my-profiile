import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  RotateCw, 
  Maximize2, 
  Upload, 
  Eye, 
  Layers, 
  Sparkles, 
  FolderCode, 
  Palette, 
  X, 
  Plus, 
  Check, 
  Sliders, 
  Grid, 
  CircleDot, 
  Image as ImageIcon,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { PROJECTS, ARTWORK_EXHIBITION_PIECES } from '../data/portfolioData';
import { ProjectItem, ArtworkPiece } from '../types';
import { SlantedA, AvantGardeText } from './SlantedA';

interface GlobeGalleryProps {
  onSelectProject: (project: ProjectItem) => void;
}

export interface GlobeItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  fallbackUrl: string;
  category: string;
  tags: string[];
  originalProject?: ProjectItem;
  originalArtwork?: ArtworkPiece;
  isCustomUpload?: boolean;
}

export const GlobeGallery: React.FC<GlobeGalleryProps> = ({ onSelectProject }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  // Combine initial projects and exhibition artwork pieces into unified items
  const initialItems: GlobeItem[] = [
    ...PROJECTS.map(p => ({
      id: p.id,
      title: p.title,
      subtitle: p.subtitle || p.role,
      imageUrl: p.localImagePath,
      fallbackUrl: p.fallbackImageUrl,
      category: p.category,
      tags: p.techStack,
      originalProject: p,
      isCustomUpload: false
    })),
    ...ARTWORK_EXHIBITION_PIECES.map(a => ({
      id: a.id,
      title: a.title,
      subtitle: a.medium,
      imageUrl: a.imagePath,
      fallbackUrl: a.fallbackImageUrl || 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
      category: 'digital-art',
      tags: a.tags,
      originalArtwork: a,
      isCustomUpload: false
    }))
  ];

  const [globeItems, setGlobeItems] = useState<GlobeItem[]>(initialItems);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [hoveredItem, setHoveredItem] = useState<GlobeItem | null>(null);
  const [hoverPosition, setHoverPosition] = useState<{ x: number; y: number } | null>(null);
  const [viewMode, setViewMode] = useState<'globe' | 'ring' | 'grid'>('globe');

  // Interactive controls state
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.003);
  const [sphereRadius, setSphereRadius] = useState<number>(6.5);

  // Upload modal state
  const [uploadModalOpen, setUploadModalOpen] = useState<boolean>(false);
  const [newImageForm, setNewImageForm] = useState({
    title: '',
    subtitle: 'Custom Portfolio Image',
    category: 'custom',
    fileUrl: '',
    previewUrl: ''
  });
  const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);

  // Filtered Items
  const filteredItems = globeItems.filter(item => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'custom') return item.isCustomUpload;
    if (selectedCategory === 'code') return item.category === 'code' || item.category === 'award-winning';
    if (selectedCategory === 'design') return item.category === 'design' || item.category === 'brand';
    if (selectedCategory === 'digital-art') return item.category === 'digital-art';
    return item.category === selectedCategory;
  });

  // Three.js Scene setup refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sphereGroupRef = useRef<THREE.Group | null>(null);
  const meshesRef = useRef<{ mesh: THREE.Mesh; item: GlobeItem }[]>([]);

  // Drag interaction refs
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });
  const currentRotationRef = useRef({ x: 0, y: 0 });

  // Handle local file selection for uploading image
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setNewImageForm(prev => ({
        ...prev,
        previewUrl: url,
        fileUrl: url,
        title: prev.title || file.name.replace(/\.[^/.]+$/, "")
      }));
    }
  };

  const handleAddCustomImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageForm.title || !newImageForm.fileUrl) return;

    const newItem: GlobeItem = {
      id: `user-img-${Date.now()}`,
      title: newImageForm.title.toUpperCase(),
      subtitle: newImageForm.subtitle,
      imageUrl: newImageForm.fileUrl,
      fallbackUrl: newImageForm.previewUrl || newImageForm.fileUrl,
      category: 'custom',
      tags: ['Uploaded Image', 'Custom Artwork', 'Ndumiso Gallery'],
      isCustomUpload: true
    };

    setGlobeItems(prev => [newItem, ...prev]);
    setUploadSuccess(true);
    setTimeout(() => {
      setUploadSuccess(false);
      setUploadModalOpen(false);
      setNewImageForm({
        title: '',
        subtitle: 'Custom Portfolio Image',
        category: 'custom',
        fileUrl: '',
        previewUrl: ''
      });
    }, 1200);
  };

  // Helper: Create Canvas texture for fallback image/label
  const createFallbackTexture = (title: string, category: string): THREE.CanvasTexture => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 340;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Dark geometric canvas background
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid lines
      ctx.strokeStyle = '#27272a';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 40) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
        ctx.stroke();
      }

      // Border outline
      ctx.strokeStyle = '#3f3f46';
      ctx.lineWidth = 6;
      ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

      // Badge
      ctx.fillStyle = '#18181b';
      ctx.fillRect(24, 24, 180, 32);
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(category.toUpperCase(), 36, 45);

      // Title
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px sans-serif';
      const words = title.split(' ');
      let line = '';
      let y = 140;
      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        if (metrics.width > canvas.width - 60 && n > 0) {
          ctx.fillText(line, 36, y);
          line = words[n] + ' ';
          y += 30;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, 36, y);

      // Footer
      ctx.fillStyle = '#71717a';
      ctx.font = '12px monospace';
      ctx.fillText('NDUMISO SHOBA PORTFOLIO', 36, canvas.height - 30);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  };

  // Main Three.js Scene Setup & Animation Loop
  useEffect(() => {
    if (!mountRef.current || viewMode !== 'globe') return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight || 600;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.fog = new THREE.FogExp2(0x09090b, 0.04);

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 16;
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x09090b, 1);
    rendererRef.current = renderer;

    mountRef.current.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xf59e0b, 2, 50);
    pointLight.position.set(10, 10, 15);
    scene.add(pointLight);

    const blueLight = new THREE.PointLight(0x6366f1, 1.5, 50);
    blueLight.position.set(-10, -10, 15);
    scene.add(blueLight);

    // 5. Wireframe Globe Inner Sphere
    const sphereGeometry = new THREE.IcosahedronGeometry(sphereRadius * 0.92, 3);
    const sphereWireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x27272a,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const innerSphere = new THREE.Mesh(sphereGeometry, sphereWireframeMaterial);

    const sphereGroup = new THREE.Group();
    sphereGroup.add(innerSphere);
    scene.add(sphereGroup);
    sphereGroupRef.current = sphereGroup;

    // Ambient Floating Particles
    const particlesCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 30;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      color: 0x71717a,
      transparent: true,
      opacity: 0.5
    });
    const particlesMesh = new THREE.Points(particleGeo, particleMat);
    scene.add(particlesMesh);

    // 6. Texture Loader & Fibonacci Spherical Distribution
    const textureLoader = new THREE.TextureLoader();
    const totalItems = filteredItems.length;
    meshesRef.current = [];

    // Card plane geometry
    const cardWidth = 2.4;
    const cardHeight = 1.6;
    const cardGeometry = new THREE.PlaneGeometry(cardWidth, cardHeight);

    filteredItems.forEach((item, index) => {
      // Fibonacci sphere mapping coordinates
      const phi = Math.acos(1 - 2 * (index + 0.5) / totalItems);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (index + 0.5);

      const x = sphereRadius * Math.sin(phi) * Math.cos(theta);
      const y = sphereRadius * Math.sin(phi) * Math.sin(theta);
      const z = sphereRadius * Math.cos(phi);

      // Create Material with texture loading + canvas fallback
      let texture: THREE.Texture;
      const primaryUrl = item.imageUrl || item.fallbackUrl;

      texture = textureLoader.load(
        primaryUrl,
        (loadedTexture) => {
          loadedTexture.colorSpace = THREE.SRGBColorSpace;
        },
        undefined,
        () => {
          // On error fallback to canvas texture
          const fallback = createFallbackTexture(item.title, item.category);
          cardMaterial.map = fallback;
          cardMaterial.needsUpdate = true;
        }
      );

      const cardMaterial = new THREE.MeshStandardMaterial({
        map: texture,
        side: THREE.DoubleSide,
        roughness: 0.3,
        metalness: 0.1,
        transparent: true,
        opacity: 0.95
      });

      const mesh = new THREE.Mesh(cardGeometry, cardMaterial);
      mesh.position.set(x, y, z);

      // Orient mesh outwards from origin
      mesh.lookAt(x * 2, y * 2, z * 2);

      // Add border outline wireframe
      const edges = new THREE.EdgesGeometry(cardGeometry);
      const lineMat = new THREE.LineBasicMaterial({ color: 0x3f3f46, linewidth: 2 });
      const line = new THREE.LineSegments(edges, lineMat);
      mesh.add(line);

      // Attach metadata to mesh
      mesh.userData = { id: item.id, item };

      sphereGroup.add(mesh);
      meshesRef.current.push({ mesh, item });
    });

    // 7. Raycaster for hover/click interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (event: MouseEvent) => {
      if (!mountRef.current) return;
      const rect = mountRef.current.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(meshesRef.current.map(m => m.mesh));

      if (intersects.length > 0) {
        const topObject = intersects[0].object as THREE.Mesh;
        const itemData = topObject.userData.item as GlobeItem;
        if (itemData) {
          setHoveredItem(itemData);
          setHoverPosition({ x: event.clientX - rect.left, y: event.clientY - rect.top });
          document.body.style.cursor = 'pointer';
        }
      } else {
        if (!isDraggingRef.current) {
          setHoveredItem(null);
          setHoverPosition(null);
          document.body.style.cursor = 'default';
        }
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: event.clientX, y: event.clientY };
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
    };

    const handleGlobalPointerMove = (event: MouseEvent) => {
      if (!isDraggingRef.current || !sphereGroupRef.current) return;

      const deltaX = event.clientX - previousMousePositionRef.current.x;
      const deltaY = event.clientY - previousMousePositionRef.current.y;

      targetRotationRef.current.y += deltaX * 0.005;
      targetRotationRef.current.x += deltaY * 0.005;

      previousMousePositionRef.current = { x: event.clientX, y: event.clientY };
    };

    const handleClick = (event: MouseEvent) => {
      if (!mountRef.current) return;
      const rect = mountRef.current.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(meshesRef.current.map(m => m.mesh));

      if (intersects.length > 0) {
        const topObject = intersects[0].object as THREE.Mesh;
        const itemData = topObject.userData.item as GlobeItem;
        if (itemData) {
          if (itemData.originalProject) {
            onSelectProject(itemData.originalProject);
          } else {
            // Trigger item inspection modal
            setHoveredItem(itemData);
          }
        }
      }
    };

    const domElem = mountRef.current;
    domElem.addEventListener('mousemove', handlePointerMove);
    domElem.addEventListener('mousedown', handlePointerDown);
    domElem.addEventListener('click', handleClick);
    window.addEventListener('mouseup', handlePointerUp);
    window.addEventListener('mousemove', handleGlobalPointerMove);

    // 8. Animation Loop with Lerp & Auto Rotation
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (sphereGroupRef.current) {
        if (autoRotate && !isDraggingRef.current) {
          targetRotationRef.current.y += rotationSpeed;
        }

        // Smooth Lerp Rotation
        currentRotationRef.current.x += (targetRotationRef.current.x - currentRotationRef.current.x) * 0.08;
        currentRotationRef.current.y += (targetRotationRef.current.y - currentRotationRef.current.y) * 0.08;

        sphereGroupRef.current.rotation.x = currentRotationRef.current.x;
        sphereGroupRef.current.rotation.y = currentRotationRef.current.y;

        // Dynamic depth opacity scaling for cards facing away
        meshesRef.current.forEach(({ mesh }) => {
          const worldPos = new THREE.Vector3();
          mesh.getWorldPosition(worldPos);
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (mat) {
            // Cards closer to camera (z > 0) are fully opaque; z < -1 fade slightly
            const distanceRatio = (worldPos.z + sphereRadius) / (sphereRadius * 2);
            mat.opacity = Math.max(0.2, Math.min(1.0, distanceRatio * 1.2));
          }
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const newW = mountRef.current.clientWidth;
      const newH = mountRef.current.clientHeight || 600;
      cameraRef.current.aspect = newW / newH;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (domElem) {
        domElem.removeEventListener('mousemove', handlePointerMove);
        domElem.removeEventListener('mousedown', handlePointerDown);
        domElem.removeEventListener('click', handleClick);
      }
      window.removeEventListener('mouseup', handlePointerUp);
      window.removeEventListener('mousemove', handleGlobalPointerMove);
      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.domElement.remove();
      }
    };
  }, [filteredItems, viewMode, sphereRadius, autoRotate, rotationSpeed]);

  return (
    <section id="interactive-globe-gallery" className="py-24 bg-[#09090b] text-zinc-100 border-b border-zinc-800 relative overflow-hidden select-none">
      
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-zinc-900 text-zinc-300 border border-zinc-800 text-[10px] font-mono font-bold uppercase tracking-[0.2em]">
              <Globe className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>INTERACTIVE 3D GLOBE SHOWCASE</span>
            </div>

            <h2 className="text-3xl sm:text-6xl font-black text-white tracking-tight uppercase font-avantgarde">
              <AvantGardeText text="3D ROTATING GLOBE" /> <br />
              <span className="text-zinc-500 font-light font-heading italic text-2xl sm:text-5xl">Interactive Image Sphere</span>
            </h2>

            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl font-sans">
              Drag to rotate the 3D globe in any direction. Click any image card on the sphere to inspect full case details or upload your own portfolio images.
            </p>
          </div>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            
            <button
              onClick={() => setUploadModalOpen(true)}
              className="px-4 py-2.5 rounded-sm bg-white hover:bg-zinc-200 text-black font-bold uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg"
            >
              <Upload className="w-4 h-4 text-black" />
              <span>Upload / Replace Images</span>
            </button>

            {/* View Mode Switcher */}
            <div className="inline-flex items-center p-1 bg-zinc-950 border border-zinc-800 rounded-sm">
              <button
                onClick={() => setViewMode('globe')}
                className={`px-3 py-1.5 rounded-sm text-[10px] uppercase font-bold flex items-center gap-1.5 transition-colors ${
                  viewMode === 'globe' ? 'bg-amber-400 text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>3D Globe</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-sm text-[10px] uppercase font-bold flex items-center gap-1.5 transition-colors ${
                  viewMode === 'grid' ? 'bg-amber-400 text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Grid View</span>
              </button>
            </div>

          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-800 font-mono text-[10px]">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'ALL PORTFOLIO IMAGES' },
              { id: 'code', label: 'C# / ASP.NET / REACT' },
              { id: 'design', label: 'BRAND DESIGN' },
              { id: 'digital-art', label: 'DIGITAL ART' },
              { id: 'custom', label: 'MY UPLOADED IMAGES' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-sm uppercase tracking-wider transition-all border ${
                  selectedCategory === cat.id
                    ? 'bg-white text-black font-bold border-white'
                    : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="text-zinc-500 uppercase tracking-widest">
            {filteredItems.length} CARDS ORBITING ON SPHERE
          </div>
        </div>

        {/* 3D Globe Interactive Canvas Box */}
        {viewMode === 'globe' ? (
          <div className="relative w-full h-[620px] rounded-sm bg-zinc-950 border border-zinc-800 overflow-hidden group shadow-2xl">
            
            {/* The WebGL Canvas */}
            <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

            {/* Orbit Instructions Overlay */}
            <div className="absolute top-4 left-4 pointer-events-none font-mono text-[10px] space-y-1 bg-black/70 p-3 rounded-sm border border-zinc-800 backdrop-blur-md">
              <div className="text-amber-400 font-bold flex items-center gap-1.5">
                <RotateCw className="w-3.5 h-3.5 animate-spin" />
                <span>3D DRAG ROTATION ACTIVE</span>
              </div>
              <p className="text-zinc-400">Click &amp; drag anywhere to rotate sphere</p>
              <p className="text-zinc-500">Click any card to inspect or open details</p>
            </div>

            {/* Interactive Control HUD Overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 bg-black/80 p-3 rounded-sm border border-zinc-800 backdrop-blur-md font-mono text-[10px]">
              
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoRotate}
                    onChange={(e) => setAutoRotate(e.target.checked)}
                    className="accent-amber-400"
                  />
                  <span>AUTO ROTATE GLOBE</span>
                </label>

                <div className="hidden sm:flex items-center gap-2 text-zinc-400">
                  <span>SPEED:</span>
                  <input
                    type="range"
                    min="0.0005"
                    max="0.008"
                    step="0.0005"
                    value={rotationSpeed}
                    onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                    className="w-20 accent-amber-400 cursor-pointer"
                  />
                </div>

                <div className="hidden md:flex items-center gap-2 text-zinc-400">
                  <span>SPHERE SCALE:</span>
                  <input
                    type="range"
                    min="4.5"
                    max="8.5"
                    step="0.5"
                    value={sphereRadius}
                    onChange={(e) => setSphereRadius(parseFloat(e.target.value))}
                    className="w-20 accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>

              <div className="text-zinc-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                <span className="text-white font-bold">Ndumiso Shoba 3D Engine</span>
              </div>

            </div>

            {/* Hover Floating Card Tooltip */}
            {hoveredItem && hoverPosition && (
              <div
                style={{
                  left: `${hoverPosition.x + 15}px`,
                  top: `${hoverPosition.y - 40}px`
                }}
                className="absolute pointer-events-none bg-zinc-900 text-white border border-amber-400/50 p-3 rounded-sm shadow-2xl z-30 max-w-xs font-mono space-y-1 transform -translate-y-1/2 transition-transform"
              >
                <div className="text-[9px] text-amber-400 uppercase font-bold tracking-widest">
                  {hoveredItem.category.toUpperCase()}
                </div>
                <div className="text-xs font-bold text-white uppercase font-avantgarde">
                  {hoveredItem.title}
                </div>
                <div className="text-[10px] text-zinc-400 font-sans line-clamp-1">
                  {hoveredItem.subtitle}
                </div>
              </div>
            )}

          </div>
        ) : (
          /* Grid View Fallback */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => item.originalProject && onSelectProject(item.originalProject)}
                className="group p-4 bg-zinc-950 border border-zinc-800 rounded-sm hover:border-amber-400/60 transition-all duration-300 cursor-pointer space-y-3"
              >
                <div className="aspect-video bg-black rounded-sm overflow-hidden border border-zinc-800 relative">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = item.fallbackUrl;
                    }}
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-sm bg-black/80 text-[9px] font-mono font-bold text-amber-400 border border-zinc-800 uppercase">
                    {item.category}
                  </div>
                </div>

                <div className="space-y-1 font-mono">
                  <h3 className="text-sm font-bold text-white uppercase group-hover:text-amber-400 transition-colors font-avantgarde">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-sans line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Upload / Replace Image Modal */}
      <AnimatePresence>
        {uploadModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-[#09090b] text-zinc-100 border border-zinc-800 rounded-sm shadow-2xl font-mono overflow-hidden"
            >
              <div className="p-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Upload className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Upload Personal Portfolio Image
                  </h3>
                </div>
                <button
                  onClick={() => setUploadModalOpen(false)}
                  className="p-1 text-zinc-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddCustomImage} className="p-6 space-y-4">
                {uploadSuccess ? (
                  <div className="p-8 text-center space-y-3">
                    <div className="w-12 h-12 rounded-sm bg-amber-400 text-black flex items-center justify-center mx-auto font-bold">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-white uppercase">
                      Image Mounted onto 3D Globe!
                    </h4>
                    <p className="text-xs text-zinc-400 font-sans">
                      Your uploaded image is now live and orbiting on Ndumiso Shoba's 3D Globe Portfolio.
                    </p>
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                        Image Title / Label *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. MY BRAND LOGO CONCEPT"
                        value={newImageForm.title}
                        onChange={(e) => setNewImageForm({ ...newImageForm, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-sm bg-zinc-950 border border-zinc-800 text-white text-xs font-sans focus:outline-none focus:border-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                        Select Image File *
                      </label>
                      <div className="p-5 rounded-sm bg-zinc-950 border border-dashed border-zinc-800 hover:border-amber-400/50 transition-colors text-center space-y-2 relative">
                        {newImageForm.previewUrl ? (
                          <div className="space-y-2">
                            <img
                              src={newImageForm.previewUrl}
                              alt="Preview"
                              className="max-h-40 mx-auto rounded-sm border border-zinc-800 object-contain"
                            />
                            <p className="text-[10px] text-amber-400">File attached &amp; ready to publish</p>
                          </div>
                        ) : (
                          <>
                            <ImageIcon className="w-8 h-8 text-zinc-500 mx-auto" />
                            <p className="text-xs text-zinc-300">Click to attach image file from device</p>
                            <p className="text-[10px] text-zinc-500">PNG, JPG, WEBP, SVG</p>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setUploadModalOpen(false)}
                        className="px-4 py-2 rounded-sm bg-zinc-900 text-zinc-400 hover:text-white text-xs uppercase"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-sm bg-white hover:bg-zinc-200 text-black font-bold text-xs uppercase tracking-wider"
                      >
                        Mount onto 3D Globe
                      </button>
                    </div>
                  </>
                )}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
