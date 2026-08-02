import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Palette, 
  Upload, 
  Maximize2, 
  Eye, 
  Plus, 
  X, 
  Image as ImageIcon, 
  Check, 
  Sliders, 
  Sparkles, 
  Share2, 
  Globe, 
  RotateCw, 
  Grid 
} from 'lucide-react';
import { ARTWORK_EXHIBITION_PIECES } from '../data/portfolioData';
import { ArtworkPiece } from '../types';
import { LazyImage } from './LazyImage';
import { SlantedA, AvantGardeText } from './SlantedA';

// Helper function to create canvas texture fallback if an image URL fails to load
const createFallbackTexture = (title: string, medium: string): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 380;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle grid pattern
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

    // Outer border
    ctx.strokeStyle = '#3f3f46';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

    // Badge
    ctx.fillStyle = '#18181b';
    ctx.fillRect(24, 24, 220, 32);
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('NDUMISO SHOBA ART', 36, 45);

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

    // Subtitle
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '13px monospace';
    ctx.fillText(medium.substring(0, 40), 36, y + 40);

    // Footer
    ctx.fillStyle = '#71717a';
    ctx.font = '11px monospace';
    ctx.fillText('AVANT GARDE EXHIBITION 2026', 36, canvas.height - 30);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
};

interface ArtworkGlobeCanvasProps {
  artworks: ArtworkPiece[];
  onSelectArtwork: (artwork: ArtworkPiece) => void;
  autoRotate: boolean;
  rotationSpeed: number;
  sphereRadius: number;
}

const ArtworkGlobeCanvas: React.FC<ArtworkGlobeCanvasProps> = ({
  artworks,
  onSelectArtwork,
  autoRotate,
  rotationSpeed,
  sphereRadius
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredArt, setHoveredArt] = useState<ArtworkPiece | null>(null);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number } | null>(null);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sphereGroupRef = useRef<THREE.Group | null>(null);
  const meshesRef = useRef<{ mesh: THREE.Mesh; art: ArtworkPiece }[]>([]);

  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });
  const currentRotationRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight || 580;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.fog = new THREE.FogExp2(0x09090b, 0.04);

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 15;
    cameraRef.current = camera;

    // 3. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x09090b, 1);
    rendererRef.current = renderer;

    mountRef.current.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const goldPointLight = new THREE.PointLight(0xf59e0b, 2.5, 40);
    goldPointLight.position.set(10, 10, 15);
    scene.add(goldPointLight);

    const bluePointLight = new THREE.PointLight(0x6366f1, 1.5, 40);
    bluePointLight.position.set(-10, -10, 15);
    scene.add(bluePointLight);

    // 5. Sphere Wireframe Core
    const sphereGeometry = new THREE.IcosahedronGeometry(sphereRadius * 0.9, 3);
    const sphereWireframeMat = new THREE.MeshBasicMaterial({
      color: 0x27272a,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const innerSphere = new THREE.Mesh(sphereGeometry, sphereWireframeMat);

    const sphereGroup = new THREE.Group();
    sphereGroup.add(innerSphere);
    scene.add(sphereGroup);
    sphereGroupRef.current = sphereGroup;

    // Ambient dust particles
    const particleGeo = new THREE.BufferGeometry();
    const particleCount = 180;
    const posArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 30;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.06,
      color: 0x71717a,
      transparent: true,
      opacity: 0.4
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 6. Texture Loader and Fibonacci Placement
    const textureLoader = new THREE.TextureLoader();
    const totalArtworks = artworks.length;
    meshesRef.current = [];

    const cardWidth = 2.4;
    const cardHeight = 1.6;
    const cardGeo = new THREE.PlaneGeometry(cardWidth, cardHeight);

    artworks.forEach((art, index) => {
      // Fibonacci sphere distribution
      const phi = Math.acos(1 - 2 * (index + 0.5) / Math.max(totalArtworks, 1));
      const theta = Math.PI * (1 + Math.sqrt(5)) * (index + 0.5);

      const x = sphereRadius * Math.sin(phi) * Math.cos(theta);
      const y = sphereRadius * Math.sin(phi) * Math.sin(theta);
      const z = sphereRadius * Math.cos(phi);

      let texture: THREE.Texture;
      texture = textureLoader.load(
        art.imagePath,
        (loadedTex) => {
          loadedTex.colorSpace = THREE.SRGBColorSpace;
        },
        undefined,
        () => {
          // Fallback if image load fails
          const fallbackTex = createFallbackTexture(art.title, art.medium);
          cardMat.map = fallbackTex;
          cardMat.needsUpdate = true;
        }
      );

      const cardMat = new THREE.MeshStandardMaterial({
        map: texture,
        side: THREE.DoubleSide,
        roughness: 0.3,
        metalness: 0.1,
        transparent: true,
        opacity: 0.95
      });

      const mesh = new THREE.Mesh(cardGeo, cardMat);
      mesh.position.set(x, y, z);
      mesh.lookAt(x * 2, y * 2, z * 2);

      // Gold/Zinc border outline
      const edges = new THREE.EdgesGeometry(cardGeo);
      const lineMat = new THREE.LineBasicMaterial({ color: art.featured ? 0xf59e0b : 0x3f3f46, linewidth: 2 });
      const borderLine = new THREE.LineSegments(edges, lineMat);
      mesh.add(borderLine);

      mesh.userData = { artwork: art };

      sphereGroup.add(mesh);
      meshesRef.current.push({ mesh, art });
    });

    // 7. Raycaster interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (e: MouseEvent) => {
      if (!mountRef.current) return;
      const rect = mountRef.current.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(meshesRef.current.map(m => m.mesh));

      if (intersects.length > 0) {
        const topObj = intersects[0].object as THREE.Mesh;
        const artData = topObj.userData.artwork as ArtworkPiece;
        if (artData) {
          setHoveredArt(artData);
          setHoverPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
          document.body.style.cursor = 'pointer';
        }
      } else {
        if (!isDraggingRef.current) {
          setHoveredArt(null);
          setHoverPos(null);
          document.body.style.cursor = 'default';
        }
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleGlobalPointerUp = () => {
      isDraggingRef.current = false;
    };

    const handleGlobalPointerMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !sphereGroupRef.current) return;

      const deltaX = e.clientX - previousMousePositionRef.current.x;
      const deltaY = e.clientY - previousMousePositionRef.current.y;

      targetRotationRef.current.y += deltaX * 0.005;
      targetRotationRef.current.x += deltaY * 0.005;

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleClick = (e: MouseEvent) => {
      if (!mountRef.current) return;
      const rect = mountRef.current.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(meshesRef.current.map(m => m.mesh));

      if (intersects.length > 0) {
        const topObj = intersects[0].object as THREE.Mesh;
        const artData = topObj.userData.artwork as ArtworkPiece;
        if (artData) {
          onSelectArtwork(artData);
        }
      }
    };

    const dom = mountRef.current;
    dom.addEventListener('mousemove', handlePointerMove);
    dom.addEventListener('mousedown', handlePointerDown);
    dom.addEventListener('click', handleClick);
    window.addEventListener('mouseup', handleGlobalPointerUp);
    window.addEventListener('mousemove', handleGlobalPointerMove);

    // 8. Animation loop
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (sphereGroupRef.current) {
        if (autoRotate && !isDraggingRef.current) {
          targetRotationRef.current.y += rotationSpeed;
        }

        currentRotationRef.current.x += (targetRotationRef.current.x - currentRotationRef.current.x) * 0.08;
        currentRotationRef.current.y += (targetRotationRef.current.y - currentRotationRef.current.y) * 0.08;

        sphereGroupRef.current.rotation.x = currentRotationRef.current.x;
        sphereGroupRef.current.rotation.y = currentRotationRef.current.y;

        // Depth opacity falloff
        meshesRef.current.forEach(({ mesh }) => {
          const worldPos = new THREE.Vector3();
          mesh.getWorldPosition(worldPos);
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (mat) {
            const distanceRatio = (worldPos.z + sphereRadius) / (sphereRadius * 2);
            mat.opacity = Math.max(0.2, Math.min(1.0, distanceRatio * 1.25));
          }
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const newW = mountRef.current.clientWidth;
      const newH = mountRef.current.clientHeight || 580;
      cameraRef.current.aspect = newW / newH;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (dom) {
        dom.removeEventListener('mousemove', handlePointerMove);
        dom.removeEventListener('mousedown', handlePointerDown);
        dom.removeEventListener('click', handleClick);
      }
      window.removeEventListener('mouseup', handleGlobalPointerUp);
      window.removeEventListener('mousemove', handleGlobalPointerMove);
      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.domElement.remove();
      }
    };
  }, [artworks, sphereRadius, autoRotate, rotationSpeed, onSelectArtwork]);

  return (
    <div className="relative w-full h-[620px] rounded-sm bg-zinc-950 border border-zinc-800 overflow-hidden shadow-2xl group">
      
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Orbit Instruction Tag */}
      <div className="absolute top-4 left-4 pointer-events-none font-mono text-[10px] space-y-1 bg-black/80 p-3 rounded-sm border border-zinc-800 backdrop-blur-md z-10">
        <div className="text-amber-400 font-bold flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-amber-400 animate-spin" />
          <span>3D ROTATING ART GLOBE</span>
        </div>
        <p className="text-zinc-400">Drag anywhere to orbit sphere</p>
        <p className="text-zinc-500">Click any card to view artwork plaque</p>
      </div>

      {/* Floating Tooltip */}
      {hoveredArt && hoverPos && (
        <div
          style={{
            left: `${hoverPos.x + 16}px`,
            top: `${hoverPos.y - 35}px`
          }}
          className="absolute pointer-events-none bg-zinc-900/95 text-white border border-amber-400/60 p-3 rounded-sm shadow-2xl z-30 max-w-xs font-mono space-y-1 transform -translate-y-1/2 backdrop-blur-md"
        >
          <div className="text-[9px] text-amber-400 uppercase font-bold tracking-widest flex items-center gap-1.5">
            <span>EXHIBIT NO. #{hoveredArt.id}</span>
            {hoveredArt.featured && <span className="text-amber-300">• FEATURED</span>}
          </div>
          <div className="text-xs font-bold text-white uppercase font-avantgarde">
            {hoveredArt.title}
          </div>
          <div className="text-[10px] text-zinc-400 font-sans line-clamp-1">
            {hoveredArt.medium}
          </div>
        </div>
      )}

    </div>
  );
};

export const ArtExhibition: React.FC = () => {
  const [artworks, setArtworks] = useState<ArtworkPiece[]>(ARTWORK_EXHIBITION_PIECES);
  const [selectedMedium, setSelectedMedium] = useState<string>('all');
  const [activeArtwork, setActiveArtwork] = useState<ArtworkPiece | null>(null);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [spotlightMode, setSpotlightMode] = useState<'dark' | 'spotlight' | 'white'>('spotlight');

  // 3D Globe View Controls
  const [viewMode, setViewMode] = useState<'globe' | 'grid'>('globe');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.003);
  const [sphereRadius, setSphereRadius] = useState<number>(6.5);

  // Form State for uploading new art
  const [newArt, setNewArt] = useState({
    title: '',
    medium: 'Digital Painting & Graphic Design',
    year: '2026',
    dimensions: '3840 x 2160 px',
    description: '',
    imagePath: '',
    previewUrl: ''
  });
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Filter artworks
  const filteredArtworks = artworks.filter(art => {
    if (selectedMedium === 'all') return true;
    if (selectedMedium === 'typography') return art.tags.some(t => t.toLowerCase().includes('avant garde') || t.toLowerCase().includes('typography'));
    if (selectedMedium === '3d') return art.tags.some(t => t.toLowerCase().includes('3d') || t.toLowerCase().includes('sculpture'));
    if (selectedMedium === 'painting') return art.tags.some(t => t.toLowerCase().includes('painting') || t.toLowerCase().includes('generative'));
    if (selectedMedium === 'brand') return art.tags.some(t => t.toLowerCase().includes('brand') || t.toLowerCase().includes('design'));
    return true;
  });

  // Handle local image file upload selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setNewArt(prev => ({
        ...prev,
        previewUrl: url,
        imagePath: url,
        title: prev.title || file.name.replace(/\.[^/.]+$/, "")
      }));
    }
  };

  const handleAddArtwork = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArt.title || (!newArt.imagePath && !newArt.previewUrl)) return;

    const piece: ArtworkPiece = {
      id: `custom-art-${Date.now()}`,
      title: newArt.title.toUpperCase(),
      medium: newArt.medium,
      year: newArt.year || '2026',
      dimensions: newArt.dimensions || 'Custom Size',
      imagePath: newArt.previewUrl || newArt.imagePath || 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
      fallbackImageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
      description: newArt.description || 'Custom artwork submitted to Ndumiso Shoba\'s live virtual 3D globe gallery exhibition.',
      tags: ['Custom Upload', 'Exhibition Piece', 'Ndumiso Shoba Gallery'],
      featured: true
    };

    setArtworks(prev => [piece, ...prev]);
    setUploadSuccess(true);
    setTimeout(() => {
      setUploadSuccess(false);
      setUploadModalOpen(false);
      setNewArt({
        title: '',
        medium: 'Digital Painting & Graphic Design',
        year: '2026',
        dimensions: '3840 x 2160 px',
        description: '',
        imagePath: '',
        previewUrl: ''
      });
    }, 1200);
  };

  return (
    <section id="art-exhibition" className="py-24 bg-[#09090b] text-zinc-100 border-b border-zinc-800 relative overflow-hidden">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-14 space-y-4">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-zinc-900 text-zinc-300 border border-zinc-800 text-[10px] font-mono font-bold uppercase tracking-[0.2em]">
            <Globe className="w-3.5 h-3.5 text-amber-400 animate-spin" />
            <span>HERB LUBALIN INSPIRED 3D EXHIBITION GLOBE</span>
          </div>

          <h2 className="text-3xl sm:text-6xl font-black text-white tracking-tight leading-none uppercase font-avantgarde">
            <AvantGardeText text="3D ROTATING GLOBE" /> <br />
            <span className="text-zinc-500 font-light font-heading italic text-2xl sm:text-5xl">Digital Artwork &amp; Typography Sphere</span>
          </h2>

          <p className="text-xs sm:text-sm text-zinc-400 font-sans max-w-2xl mx-auto leading-relaxed">
            Curated visual art collection by <strong>Ndumiso Shoba</strong> mapped onto a 3D rotating globe. Click and drag the sphere to explore artwork pieces in 3D space, or click any card to inspect full exhibition details.
          </p>

          {/* Action Bar & View Switcher */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setUploadModalOpen(true)}
              className="px-5 py-2.5 rounded-sm bg-white hover:bg-zinc-200 text-black font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg hover:scale-[1.02]"
            >
              <Plus className="w-4 h-4 text-black" />
              <span>Submit / Upload Artwork</span>
            </button>

            {/* View Mode Switcher */}
            <div className="inline-flex items-center p-1 bg-zinc-950 border border-zinc-800 rounded-sm font-mono text-xs">
              <button
                onClick={() => setViewMode('globe')}
                className={`px-3 py-1.5 rounded-sm text-[10px] uppercase font-bold flex items-center gap-1.5 transition-colors ${
                  viewMode === 'globe' ? 'bg-amber-400 text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>3D Globe Sphere</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-sm text-[10px] uppercase font-bold flex items-center gap-1.5 transition-colors ${
                  viewMode === 'grid' ? 'bg-amber-400 text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Exhibition Wall Grid</span>
              </button>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-zinc-950 border border-zinc-800 text-[10px] font-mono text-zinc-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{artworks.length} EXHIBITION PIECES LIVE</span>
            </div>
          </div>

        </div>

        {/* Medium Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-800">
          
          <div className="flex flex-wrap gap-2 font-mono text-[10px]">
            {[
              { id: 'all', label: 'ALL EXHIBITION WORKS' },
              { id: 'typography', label: 'AVANT GARDE TYPOGRAPHY' },
              { id: '3d', label: '3D & MONOLITHS' },
              { id: 'painting', label: 'DIGITAL PAINTINGS' },
              { id: 'brand', label: 'BRAND POSTERS' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedMedium(tab.id)}
                className={`px-3.5 py-2 rounded-sm uppercase tracking-wider transition-all border ${
                  selectedMedium === tab.id
                    ? 'bg-white text-black font-bold border-white'
                    : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            ORBITING {filteredArtworks.length} OF {artworks.length} PIECES
          </div>

        </div>

        {/* Main Exhibition Display: 3D Globe Sphere vs Wall Grid */}
        {viewMode === 'globe' ? (
          <div className="space-y-4">
            <ArtworkGlobeCanvas
              artworks={filteredArtworks}
              onSelectArtwork={(art) => setActiveArtwork(art)}
              autoRotate={autoRotate}
              rotationSpeed={rotationSpeed}
              sphereRadius={sphereRadius}
            />

            {/* 3D Globe Control Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-zinc-950 p-4 rounded-sm border border-zinc-800 font-mono text-[10px] text-zinc-400">
              <div className="flex flex-wrap items-center gap-6">
                <label className="flex items-center gap-2 text-zinc-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoRotate}
                    onChange={(e) => setAutoRotate(e.target.checked)}
                    className="accent-amber-400 cursor-pointer"
                  />
                  <span>AUTO-ROTATE GLOBE</span>
                </label>

                <div className="flex items-center gap-2">
                  <span>ROTATION SPEED:</span>
                  <input
                    type="range"
                    min="0.0005"
                    max="0.008"
                    step="0.0005"
                    value={rotationSpeed}
                    onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                    className="w-24 accent-amber-400 cursor-pointer"
                  />
                </div>

                <div className="hidden sm:flex items-center gap-2">
                  <span>SPHERE SCALE:</span>
                  <input
                    type="range"
                    min="4.5"
                    max="8.5"
                    step="0.5"
                    value={sphereRadius}
                    onChange={(e) => setSphereRadius(parseFloat(e.target.value))}
                    className="w-24 accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>

              <div className="text-zinc-500 uppercase">
                Ndumiso Shoba WebGL 3D Engine
              </div>
            </div>
          </div>
        ) : (
          /* Wall Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArtworks.map((art) => (
              <motion.div
                key={art.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group rounded-sm bg-zinc-950 border border-zinc-800 overflow-hidden flex flex-col justify-between hover:border-zinc-700 transition-all duration-300 shadow-xl"
              >
                {/* Artwork Canvas Container */}
                <div 
                  className="relative aspect-[4/3] bg-black overflow-hidden cursor-pointer"
                  onClick={() => setActiveArtwork(art)}
                >
                  <LazyImage
                    src={art.imagePath}
                    fallbackSrc={art.fallbackImageUrl || 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80'}
                    alt={art.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                    <span className="px-2.5 py-1 rounded-sm bg-white text-black text-[10px] font-mono font-bold uppercase tracking-wider">
                      INSPECT ARTWORK
                    </span>
                    <div className="p-2 rounded-sm bg-black/80 text-white border border-zinc-700">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  {art.featured && (
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-0.5 rounded-sm bg-amber-400 text-black text-[9px] font-mono font-bold uppercase tracking-widest">
                        FEATURED EXHIBIT
                      </span>
                    </div>
                  )}
                </div>

                {/* Artwork Plaque Info */}
                <div className="p-5 space-y-3 font-mono border-t border-zinc-800 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-zinc-500">
                      <span>{art.year}</span>
                      <span>{art.dimensions || '3840 x 2160'}</span>
                    </div>

                    <h3 className="text-base font-bold text-white tracking-tight uppercase font-avantgarde group-hover:text-amber-400 transition-colors">
                      <AvantGardeText text={art.title} />
                    </h3>

                    <p className="text-xs text-zinc-400 font-sans line-clamp-2 pt-1">
                      {art.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-900 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {art.tags.slice(0, 3).map(t => (
                        <span key={t} className="px-1.5 py-0.5 rounded-sm bg-zinc-900 text-zinc-400 border border-zinc-800 text-[9px]">
                          {t}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setActiveArtwork(art)}
                      className="text-[10px] font-bold text-zinc-300 hover:text-white uppercase tracking-wider flex items-center gap-1 group-hover:underline"
                    >
                      <span>VIEW PLAQUE</span>
                      <Eye className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        )}

      </div>

      {/* Lightbox Artwork Inspection Modal */}
      <AnimatePresence>
        {activeArtwork && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-5xl bg-[#09090b] text-zinc-100 border border-zinc-800 rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            >
              {/* Top Modal Bar */}
              <div className="p-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between sticky top-0 z-20 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 rounded-sm bg-zinc-900 text-amber-400 border border-zinc-800 text-[10px] uppercase font-bold">
                    EXHIBITION NO. #{activeArtwork.id}
                  </span>
                  <span className="text-white font-bold hidden sm:inline uppercase">
                    {activeArtwork.title}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="hidden sm:flex items-center gap-1 bg-zinc-900 border border-zinc-800 p-1 rounded-sm text-[10px]">
                    <button
                      onClick={() => setSpotlightMode('spotlight')}
                      className={`px-2 py-0.5 rounded-sm ${spotlightMode === 'spotlight' ? 'bg-white text-black font-bold' : 'text-zinc-400'}`}
                    >
                      SPOTLIGHT
                    </button>
                    <button
                      onClick={() => setSpotlightMode('dark')}
                      className={`px-2 py-0.5 rounded-sm ${spotlightMode === 'dark' ? 'bg-white text-black font-bold' : 'text-zinc-400'}`}
                    >
                      DARKROOM
                    </button>
                    <button
                      onClick={() => setSpotlightMode('white')}
                      className={`px-2 py-0.5 rounded-sm ${spotlightMode === 'white' ? 'bg-white text-black font-bold' : 'text-zinc-400'}`}
                    >
                      WHITE CUBE
                    </button>
                  </div>

                  <button
                    onClick={() => setActiveArtwork(null)}
                    className="p-1.5 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Lightbox Body */}
              <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
                <div className={`lg:col-span-8 p-6 sm:p-10 flex items-center justify-center transition-colors ${
                  spotlightMode === 'white'
                    ? 'bg-zinc-100 text-black'
                    : spotlightMode === 'spotlight'
                    ? 'bg-gradient-to-b from-zinc-900 via-black to-zinc-950'
                    : 'bg-black'
                }`}>
                  <div className="relative max-h-[60vh] sm:max-h-[70vh] shadow-2xl border border-zinc-800/80 overflow-hidden group">
                    <LazyImage
                      src={activeArtwork.imagePath}
                      fallbackSrc={activeArtwork.fallbackImageUrl || 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80'}
                      alt={activeArtwork.title}
                      className="max-h-[60vh] sm:max-h-[70vh] w-auto object-contain"
                    />
                  </div>
                </div>

                {/* Plaque Metadata Column */}
                <div className="lg:col-span-4 p-6 bg-zinc-950 border-t lg:border-t-0 lg:border-l border-zinc-800 space-y-6 font-mono flex flex-col justify-between">
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] text-amber-400 uppercase tracking-widest block font-bold">EXHIBITION PLAQUE</span>
                      <h3 className="text-xl font-black text-white uppercase tracking-tight font-avantgarde mt-1">
                        <AvantGardeText text={activeArtwork.title} />
                      </h3>
                      <p className="text-xs text-zinc-400 font-sans mt-2 leading-relaxed">
                        {activeArtwork.description}
                      </p>
                    </div>

                    <div className="space-y-2 pt-4 border-t border-zinc-800 text-xs">
                      <div className="flex justify-between py-1 border-b border-zinc-900">
                        <span className="text-zinc-500 uppercase text-[10px]">ARTIST</span>
                        <span className="text-white font-bold">NDUMISO SHOBA</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-zinc-900">
                        <span className="text-zinc-500 uppercase text-[10px]">MEDIUM</span>
                        <span className="text-zinc-300 text-[11px] text-right">{activeArtwork.medium}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-zinc-900">
                        <span className="text-zinc-500 uppercase text-[10px]">YEAR</span>
                        <span className="text-white">{activeArtwork.year}</span>
                      </div>
                      {activeArtwork.dimensions && (
                        <div className="flex justify-between py-1 border-b border-zinc-900">
                          <span className="text-zinc-500 uppercase text-[10px]">DIMENSIONS</span>
                          <span className="text-zinc-400 text-[11px]">{activeArtwork.dimensions}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">TAGS</span>
                      <div className="flex flex-wrap gap-1">
                        {activeArtwork.tags.map(t => (
                          <span key={t} className="px-2 py-0.5 rounded-sm bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-300">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-800 space-y-2">
                    <button
                      onClick={() => alert(`Inquiry recorded for "${activeArtwork.title}". Connect via contact section below!`)}
                      className="w-full py-2.5 rounded-sm bg-white hover:bg-zinc-200 text-black font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>Inquire / Request Print</span>
                    </button>
                    <button
                      onClick={() => setActiveArtwork(null)}
                      className="w-full py-2 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white text-xs uppercase tracking-wider border border-zinc-800"
                    >
                      Close View
                    </button>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Upload Artwork Modal */}
      <AnimatePresence>
        {uploadModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-xl bg-[#09090b] text-zinc-100 border border-zinc-800 rounded-sm shadow-2xl overflow-hidden font-mono"
            >
              <div className="p-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Upload className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Submit Artwork to 3D Globe Gallery
                  </h3>
                </div>
                <button
                  onClick={() => setUploadModalOpen(false)}
                  className="p-1 rounded-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddArtwork} className="p-6 space-y-4">
                {uploadSuccess ? (
                  <div className="p-8 text-center space-y-3">
                    <div className="w-12 h-12 rounded-sm bg-amber-400 text-black flex items-center justify-center mx-auto font-bold">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-white uppercase">
                      Artwork Mounted onto 3D Globe!
                    </h4>
                    <p className="text-xs text-zinc-400 font-sans">
                      Your artwork has been mounted onto Ndumiso Shoba's live 3D globe gallery exhibition.
                    </p>
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                        Artwork Title *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. AVANT GARDE CONCEPT III"
                        value={newArt.title}
                        onChange={(e) => setNewArt({ ...newArt, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-sm bg-zinc-950 border border-zinc-800 text-white text-xs font-sans focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                          Medium
                        </label>
                        <select
                          value={newArt.medium}
                          onChange={(e) => setNewArt({ ...newArt, medium: e.target.value })}
                          className="w-full px-3 py-2 rounded-sm bg-zinc-950 border border-zinc-800 text-white text-xs font-sans focus:outline-none focus:border-white transition-colors"
                        >
                          <option>Digital Painting &amp; Graphic Design</option>
                          <option>Avant Garde Typography</option>
                          <option>3D Sculpture &amp; Monolith</option>
                          <option>Brand Identity Token System</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                          Year / Dimensions
                        </label>
                        <input
                          type="text"
                          placeholder="2026 • 3840 x 2160"
                          value={newArt.dimensions}
                          onChange={(e) => setNewArt({ ...newArt, dimensions: e.target.value })}
                          className="w-full px-3 py-2 rounded-sm bg-zinc-950 border border-zinc-800 text-white text-xs font-sans focus:outline-none focus:border-white transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                        Upload Image File *
                      </label>
                      <div className="p-4 rounded-sm bg-zinc-950 border border-dashed border-zinc-800 hover:border-zinc-700 transition-colors text-center space-y-2 relative">
                        {newArt.previewUrl ? (
                          <div className="space-y-2">
                            <img
                              src={newArt.previewUrl}
                              alt="Preview"
                              className="max-h-36 mx-auto rounded-sm border border-zinc-800 object-contain"
                            />
                            <p className="text-[10px] text-amber-400">File attached &amp; ready to publish</p>
                          </div>
                        ) : (
                          <>
                            <ImageIcon className="w-8 h-8 text-zinc-500 mx-auto" />
                            <p className="text-xs text-zinc-300">Click to select image file from your device</p>
                            <p className="text-[10px] text-zinc-500">Supports JPG, PNG, WEBP, SVG</p>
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

                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                        Description / Concept Notes
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Describe the artistic vision, typography choices, or visual inspiration..."
                        value={newArt.description}
                        onChange={(e) => setNewArt({ ...newArt, description: e.target.value })}
                        className="w-full px-3 py-2 rounded-sm bg-zinc-950 border border-zinc-800 text-white text-xs font-sans focus:outline-none focus:border-white transition-colors resize-none"
                      />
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
                        Publish to 3D Globe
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
