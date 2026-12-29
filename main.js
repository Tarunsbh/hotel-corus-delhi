/* ============================================================================
   THE CORUS HOTEL — 3D SCROLL-CINEMATIC ENGINE (Three.js r170)
   A choreographed architectural journey through Connaught Place & B-49
   ============================================================================ */

import * as THREE from './vendor/three.module.min.js';

// ----------------------------------------------------------------------------
// 1. REAL HOTEL DATA (Sources: hotelcorus.com & public listings)
// ----------------------------------------------------------------------------
const SUITES = {
  elite: {
    name: 'Elite Room',
    price: 3986,
    tag: '01 / Signature Essential',
    size: 'Complimentary Wi-Fi · Work Desk',
    desc: 'Calm, warmly proportioned accommodation designed for restful stays in central Delhi. Outfitted with air conditioning, dark wood accents, LCD satellite TV, a dedicated work desk, and an attached bathroom with hot and cold shower.',
    amenities: [
      'Welcome Drink on Arrival',
      'Complimentary High-Speed Wi-Fi',
      'Tea & Coffee Maker',
      'Electronic Safe',
      'Study / Work Table',
      'Two Mineral Water Bottles',
    ],
  },
  deluxe: {
    name: 'Deluxe Room',
    price: 4311,
    tag: '02 / Spacious Comfort',
    size: 'Approx. 20.81 sq. m. · Double',
    desc: 'Generous 20.81 sq. m. double rooms balancing warm timber tones with soft natural light. Complete with climate control, satellite LCD television, writing desk, electronic safe, and modern en-suite rain shower.',
    amenities: [
      'Approx. 20.81 sq. m. Layout',
      'Welcome Drink on Arrival',
      'Complimentary High-Speed Wi-Fi',
      'Tea & Coffee Maker',
      'Electronic Safe & Desk',
      'Hot & Cold Attached Bath',
    ],
  },
  premium: {
    name: 'Premium Room',
    price: 4311,
    tag: '03 / Elevated Retreat',
    size: 'Complimentary Wi-Fi · Quiet Corner',
    desc: 'Refined quietude overlooking the energy of Connaught Place. Thoughtfully appointed with plush bedding, direct-dial telephone, complimentary wireless internet, tea/coffee facilities, and attentive 24-hour front desk support.',
    amenities: [
      'Welcome Drink on Arrival',
      'Dedicated Business Desk',
      'Complimentary High-Speed Wi-Fi',
      'Tea & Coffee Maker',
      'Electronic Safe',
      'Two Mineral Water Bottles',
    ],
  },
  club: {
    name: 'Club Room',
    price: 5936,
    tag: '04 / Signature Sanctuary',
    size: 'Executive Class · Lounge Corner',
    desc: 'Our most elevated stay at B-49 Inner Circle. Designed with rich walnut paneling, ambient cove illumination, relaxed seating, full executive work amenities, and effortless access to OTB Dining & Connaught Place.',
    amenities: [
      'Signature Executive Styling',
      'Welcome Drink on Arrival',
      'High-Speed Wi-Fi Access',
      'Tea & Coffee Maker',
      'Electronic Safe',
      'Priority Front Desk Care',
    ],
  },
};

const LANDMARKS = [
  {
    name: 'Rajiv Chowk Metro (Gate 1)',
    kicker: 'Origin · 130 m Walk',
    detail: '130 m walk — direct interchange to Delhi’s Yellow & Blue lines.',
    pos: new THREE.Vector3(-0.9, 0.35, 1.35),
  },
  {
    name: 'Gurdwara Bangla Sahib',
    kicker: 'Spiritual Heritage · 1.5 km',
    detail: 'Serene golden-domed Sikh temple & reflective sarovar pool nearby.',
    pos: new THREE.Vector3(-4.9, 0.35, 2.2),
  },
  {
    name: 'New Delhi Railway Station',
    kicker: 'Transit Hub · 2.1 km',
    detail: 'Quick 8-minute ride via Outer Circle & Chelmsford Road.',
    pos: new THREE.Vector3(-1.4, 0.35, -5.2),
  },
  {
    name: 'India Gate',
    kicker: 'Monumental Axis · 2.6 km',
    detail: 'Direct straight south along Janpath to Kartavya Path lawns.',
    pos: new THREE.Vector3(2.8, 0.35, 5.4),
  },
  {
    name: 'Red Fort & Chandni Chowk',
    kicker: 'Old Delhi · 3.3 km',
    detail: 'Mughal sandstone ramparts and Delhi’s iconic culinary lanes.',
    pos: new THREE.Vector3(5.6, 0.35, -3.4),
  },
  {
    name: 'IGI Airport (Terminal 3)',
    kicker: 'International Gateway · 18 km',
    detail: 'Seamless Airport Express connectivity via New Delhi station.',
    pos: new THREE.Vector3(-6.2, 0.35, 5.0),
  },
];

// ----------------------------------------------------------------------------
// 2. PROCEDURAL TEXTURES (Zero external texture errors, rich PBR tactility)
// ----------------------------------------------------------------------------
function createStoneTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ddd3c4';
  ctx.fillRect(0, 0, 512, 512);
  // Subtle Lutyens sandstone strata
  for (let i = 0; i < 60; i++) {
    const y = Math.random() * 512;
    const h = 4 + Math.random() * 18;
    const shade = 202 + Math.floor(Math.random() * 34);
    ctx.fillStyle = `rgba(${shade}, ${shade - 10}, ${shade - 24}, ${0.08 + Math.random() * 0.08})`;
    ctx.fillRect(0, y, 512, h);
  }
  // Fine limestone speckles
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,250,240,0.14)' : 'rgba(90,74,58,0.08)';
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPlazaTileTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1b1612';
  ctx.fillRect(0, 0, 512, 512);
  const step = 128;
  for (let y = 0; y < 512; y += step) {
    for (let x = 0; x < 512; x += step) {
      const v = 22 + Math.floor(Math.random() * 14);
      ctx.fillStyle = `rgb(${v + 4}, ${v}, ${v - 4})`;
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
      ctx.strokeStyle = 'rgba(201,164,103,0.09)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 2, y + 2, step - 4, step - 4);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlowSprite() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(255, 232, 186, 1)');
  g.addColorStop(0.28, 'rgba(218, 174, 102, 0.65)');
  g.addColorStop(0.65, 'rgba(180, 128, 60, 0.16)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ----------------------------------------------------------------------------
// 3. THREE.JS SCENE CONSTRUCTION
// ----------------------------------------------------------------------------
class CorusExperience {
  constructor() {
    this.canvas = document.getElementById('webgl-scene');
    this.preloader = document.getElementById('preloader');
    this.preloaderFill = document.getElementById('preloader-fill');
    this.heroBackdrop = document.getElementById('hero-photo-backdrop');
    this.progressBar = document.getElementById('scroll-progress-bar');
    this.hudChapter = document.getElementById('hud-chapter');
    this.header = document.getElementById('site-header');

    this.targetScroll = 0;
    this.smoothScroll = 0;
    this.mouseX = 0;
    this.mouseY = 0;
    this.smoothMouseX = 0;
    this.smoothMouseY = 0;
    this.clock = new THREE.Clock();
    this.activeLandmarkIndex = 0;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.hasWebGL = true;
    this.landmarkMeshes = [];
    this.landmarkArcs = [];
    this.lanternMeshes = [];
    this.orbitalRings = [];
    this.galleryFrames = [];

    this.chapters = Array.from(document.querySelectorAll('.chapter'));
    this.railItems = Array.from(document.querySelectorAll('.chapter-rail__item'));
    this.navLinks = Array.from(document.querySelectorAll('[data-chapter-link]'));

    this.initUI();
    this.initScene();
    this.bindEvents();
    this.finishPreloader();
    this.animate();
  }

  initScene() {
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch (err) {
      console.warn('WebGL unavailable, falling back to photographic parallax:', err);
      this.hasWebGL = false;
      document.body.classList.add('no-webgl');
      return;
    }

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.16;
    this.renderer.shadowMap.enabled = false;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0f0c0a');
    this.scene.fog = new THREE.FogExp2('#130f0c', 0.022);

    this.camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      180
    );

    // Shared procedural materials
    const stoneTex = createStoneTexture();
    const plazaTex = createPlazaTileTexture();
    this.glowTex = createGlowSprite();

    this.matLimestone = new THREE.MeshStandardMaterial({
      map: stoneTex,
      color: 0xe6dac8,
      roughness: 0.72,
      metalness: 0.06,
    });
    this.matWalnut = new THREE.MeshStandardMaterial({
      color: 0x352216,
      roughness: 0.55,
      metalness: 0.14,
    });
    this.matBrass = new THREE.MeshStandardMaterial({
      color: 0xd1a862,
      roughness: 0.28,
      metalness: 0.88,
      emissive: 0x3b270b,
      emissiveIntensity: 0.28,
    });
    this.matAmberGlow = new THREE.MeshBasicMaterial({
      color: 0xffd089,
    });
    this.matPlaza = new THREE.MeshStandardMaterial({
      map: plazaTex,
      color: 0x2d241c,
      roughness: 0.34,
      metalness: 0.38,
    });

    // Base lighting rig (animated smoothly with scroll chapter moods)
    this.hemiLight = new THREE.HemisphereLight(0x8899bb, 0x3d2817, 0.75);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xffe1b5, 1.55);
    this.keyLight.position.set(16, 22, 18);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0x6d88b5, 0.65);
    this.rimLight.position.set(-18, 12, -16);
    this.scene.add(this.rimLight);

    this.portalLight = new THREE.PointLight(0xffb55a, 34, 34, 1.4);
    this.portalLight.position.set(0, 4.2, -1.5);
    this.scene.add(this.portalLight);

    this.otbLight = new THREE.PointLight(0xff9f45, 0, 38, 1.25);
    this.otbLight.position.set(0, 4.8, -58);
    this.scene.add(this.otbLight);

    // Build each architectural chapter world along the -Z spline
    this.buildColonnadeHero();     // z: 12  → -14
    this.buildSanctuaryAtrium();   // z: -14 → -32
    this.buildSuiteGallery();      // z: -32 → -50
    this.buildOTBConstellation();  // z: -50 → -68
    this.buildConnaughtCircle();   // z: -88 (elevated aerial miniature)
    this.buildAtmosphericMotes();

    // Define cinematic camera position & lookAt splines across scroll 0 → 1
    this.cameraCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 3.6, 17.5),     // 0.00 Arrival wide hero
      new THREE.Vector3(0.6, 3.1, 8.2),      // 0.16 Gliding into B-49 portico
      new THREE.Vector3(0.0, 2.8, -11.5),    // 0.32 Entering Sanctuary atrium
      new THREE.Vector3(-2.1, 3.1, -24.5),   // 0.46 Approaching Suite gallery
      new THREE.Vector3(1.8, 2.8, -42.5),    // 0.58 Sweeping past Club & Deluxe monoliths
      new THREE.Vector3(0.0, 3.2, -55.5),    // 0.72 OTB warm pendant constellation
      new THREE.Vector3(-5.8, 11.4, -73.0),  // 0.86 Rising over Connaught Place 3D circle
      new THREE.Vector3(0.0, 9.2, -70.5),    // 1.00 Serene reserve twilight vista
    ]);

    this.lookCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 3.2, -4.0),
      new THREE.Vector3(0.0, 3.0, -14.0),
      new THREE.Vector3(0.0, 3.1, -26.0),
      new THREE.Vector3(0.2, 2.9, -40.0),
      new THREE.Vector3(-0.3, 2.9, -56.0),
      new THREE.Vector3(0.0, 4.1, -66.0),
      new THREE.Vector3(0.0, 0.2, -88.0),
      new THREE.Vector3(0.0, 1.5, -88.0),
    ]);

    // Position camera immediately at t=0
    this.camera.position.copy(this.cameraCurve.getPointAt(0));
    this.camera.lookAt(this.lookCurve.getPointAt(0));

    this.highlightLandmark(0);
    if (this.preloaderFill) this.preloaderFill.style.width = '100%';
  }

  // --- CHAPTER 1: Curved Connaught Place Georgian Colonnade ---
  buildColonnadeHero() {
    const group = new THREE.Group();

    // Expansive reflective plaza floor spanning Hero → Circle horizon
    const plaza = new THREE.Mesh(new THREE.PlaneGeometry(180, 210), this.matPlaza);
    plaza.rotation.x = -Math.PI / 2;
    plaza.position.set(0, 0, -52);
    group.add(plaza);

    // Build sweeping curved arcade columns mirroring Inner Circle
    const numBays = 10;
    const radius = 19;

    // Raised curved architectural plinth arc (two stepped travertine bands matching exact column arc)
    const plinthShape = new THREE.RingGeometry(radius - 1.45, radius + 2.8, 64, 1, Math.PI * 0.5 - 0.86, 1.72);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0xcabaa3,
      roughness: 0.62,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    const plinthTop = new THREE.Mesh(plinthShape, plinthMat);
    plinthTop.rotation.x = -Math.PI / 2;
    plinthTop.position.set(0, 0.24, 14);
    group.add(plinthTop);

    // Subtle brass step nosing hugging the curved dais front edge
    const stepArc = new THREE.RingGeometry(radius - 1.5, radius - 1.38, 64, 1, Math.PI * 0.5 - 0.86, 1.72);
    const stepMesh = new THREE.Mesh(stepArc, this.matBrass);
    stepMesh.rotation.x = -Math.PI / 2;
    stepMesh.position.set(0, 0.26, 14);
    group.add(stepMesh);

    const colGeo = new THREE.CylinderGeometry(0.42, 0.48, 6.2, 20);
    const capGeo = new THREE.BoxGeometry(1.18, 0.38, 1.18);
    const baseGeo = new THREE.BoxGeometry(1.28, 0.48, 1.28);

    for (let i = 0; i <= numBays; i++) {
      const t = (i / numBays) - 0.5;
      const angle = t * 1.48; // sweeping arc
      const x = Math.sin(angle) * radius;
      const z = 14 - Math.cos(angle) * radius;

      // Leave center bay clear so camera flies cleanly through B-49 archway!
      if (Math.abs(x) < 2.2) continue;

      const pillarGroup = new THREE.Group();
      const base = new THREE.Mesh(baseGeo, this.matLimestone);
      base.position.y = 0.24;
      const col = new THREE.Mesh(colGeo, this.matLimestone);
      col.position.y = 3.55;
      const cap = new THREE.Mesh(capGeo, this.matLimestone);
      cap.position.y = 6.75;

      // Brass uplight collar at each column base
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.55, 0.04, 10, 24),
        this.matBrass
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.54;

      pillarGroup.add(base, col, cap, ring);
      pillarGroup.position.set(x, 0, z);
      pillarGroup.rotation.y = -angle;
      group.add(pillarGroup);

      // Subtle glowing brass bollard lantern beside inner columns
      if (Math.abs(x) > 3.2 && Math.abs(x) < 12.5) {
        const bollard = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.1, 1.05, 12),
          this.matBrass
        );
        bollard.position.set(x * 0.88, 0.52, z + 2.4);
        const capGlow = new THREE.Mesh(
          new THREE.SphereGeometry(0.11, 12, 12),
          this.matAmberGlow
        );
        capGlow.position.set(x * 0.88, 1.12, z + 2.4);
        group.add(bollard, capGlow);
      }
    }

    // Grand Central Entablature & Balustrade Arch over entrance
    const cornice = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.9, 12, 48, 1.55),
      this.matLimestone
    );
    cornice.rotation.x = Math.PI / 2;
    cornice.rotation.z = Math.PI / 2 - 0.775;
    cornice.position.set(0, 7.25, 14);
    cornice.scale.set(1, 1, 0.55);
    group.add(cornice);

    // Portal brass arch framing the doorway
    const entryArch = new THREE.Mesh(
      new THREE.TorusGeometry(3.85, 0.12, 14, 48, Math.PI),
      this.matBrass
    );
    entryArch.position.set(0, 2.9, -4.6);
    group.add(entryArch);

    const entryGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: 0xffc97a,
        transparent: true,
        opacity: 0.44,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    entryGlow.scale.set(12, 9.5, 1);
    entryGlow.position.set(0, 3.6, -5.0);
    group.add(entryGlow);

    // Soft ambient colonnade wall sconces (no hard rectangular translucent planes behind headline)
    for (const side of [-1, 1]) {
      for (let w = 0; w < 3; w++) {
        const angle = side * (0.42 + w * 0.19);
        const sx = Math.sin(angle) * (radius + 1.85);
        const sz = 14 - Math.cos(angle) * (radius + 1.85);
        const sconce = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: this.glowTex,
            color: 0xffbe6d,
            transparent: true,
            opacity: 0.34,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        sconce.scale.set(3.4, 4.6, 1);
        sconce.position.set(sx, 3.1, sz);
        group.add(sconce);
      }
    }

    this.scene.add(group);
  }

  // --- CHAPTER 2: Sanctuary Atrium & Concentric Brass Orbital Rings ---
  buildSanctuaryAtrium() {
    const atrium = new THREE.Group();
    atrium.position.set(0, 0, -21);

    // Two limestone arch portals flanking the sanctuary passage
    [-5.8, 5.8].forEach((offsetZ) => {
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(5.1, 0.28, 14, 52, Math.PI),
        this.matLimestone
      );
      arch.position.set(0, 2.2, offsetZ);
      atrium.add(arch);

      [-5.1, 5.1].forEach((sx) => {
        const col = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.36, 4.4, 16),
          this.matLimestone
        );
        col.position.set(sx, 2.2, offsetZ);
        atrium.add(col);
      });
    });

    // Sculptural rotating concentric antique brass rings (echoing Inner Circle)
    const ringConfigs = [
      { r: 4.3, tube: 0.055, speedX: 0.14, speedY: 0.22, tilt: 0.4 },
      { r: 3.35, tube: 0.045, speedX: -0.18, speedY: 0.16, tilt: -0.6 },
      { r: 2.35, tube: 0.038, speedX: 0.11, speedY: -0.28, tilt: 1.05 },
    ];

    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(0, 3.6, 0);

    ringConfigs.forEach((cfg) => {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.r, cfg.tube, 18, 96),
        this.matBrass
      );
      mesh.rotation.x = cfg.tilt;
      mesh.userData = cfg;
      sculptureGroup.add(mesh);
      this.orbitalRings.push(mesh);
    });

    // Central warm brass core spark
    const coreGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: 0xffe2aa,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    coreGlow.scale.set(4.5, 4.5, 1);
    sculptureGroup.add(coreGlow);

    atrium.add(sculptureGroup);
    this.scene.add(atrium);
  }

  // --- CHAPTER 3: Floating Brass-Framed Room Gallery Monoliths ---
  buildSuiteGallery() {
    const loader = new THREE.TextureLoader();
    const gallery = new THREE.Group();
    gallery.position.set(0, 0, -37.5);

    const frameData = [
      { src: './assets/room-elite.jpg', x: -7.2, y: 3.1, z: 5.5, ry: 0.48 },
      { src: './assets/room-deluxe.jpg', x: 7.4, y: 3.25, z: 1.5, ry: -0.5 },
      { src: './assets/room-premium.jpg', x: -7.0, y: 3.0, z: -2.4, ry: 0.44 },
      { src: './assets/room-club.jpg', x: 7.2, y: 3.15, z: -5.8, ry: -0.44 },
    ];

    frameData.forEach((f, idx) => {
      const monolith = new THREE.Group();
      const tex = loader.load(f.src);
      tex.colorSpace = THREE.SRGBColorSpace;

      const backing = new THREE.Mesh(
        new THREE.BoxGeometry(5.15, 3.88, 0.16),
        this.matBrass
      );
      const photo = new THREE.Mesh(
        new THREE.PlaneGeometry(4.85, 3.64),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      photo.position.z = 0.09;

      monolith.add(backing, photo);
      monolith.position.set(f.x, f.y, f.z);
      monolith.rotation.y = f.ry;
      monolith.userData = { baseY: f.y, phase: idx * 1.4 };

      gallery.add(monolith);
      this.galleryFrames.push(monolith);
    });

    // Subtle brass floor runner rails guiding eye forward into OTB
    [-3.1, 3.1].forEach((rx) => {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.025, 22),
        this.matBrass
      );
      rail.position.set(rx, 0.03, -1);
      gallery.add(rail);
    });

    this.scene.add(gallery);
  }

  // --- CHAPTER 4: OTB Blown-Glass Pendant Constellation ---
  buildOTBConstellation() {
    const otb = new THREE.Group();
    otb.position.set(0, 0, -59);

    const rodMat = new THREE.MeshStandardMaterial({
      color: 0xa6834b,
      metalness: 0.85,
      roughness: 0.35,
    });

    for (let i = 0; i < 30; i++) {
      const angle = (i / 30) * Math.PI * 2 * 2 + (Math.random() - 0.5) * 0.4;
      const dist = 2.4 + Math.random() * 8.5;
      const x = Math.cos(angle) * dist;
      const z = Math.sin(angle) * dist * 0.85;
      const y = 3.2 + Math.random() * 4.4;
      const size = 0.14 + Math.random() * 0.24;

      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(size, 18, 18),
        new THREE.MeshBasicMaterial({
          color: i % 3 === 0 ? 0xffe6ba : 0xffb861,
          transparent: true,
          opacity: 0.92,
        })
      );
      bulb.position.set(x, y, z);

      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowTex,
          color: 0xffb55a,
          transparent: true,
          opacity: 0.52,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      halo.scale.set(size * 7.8, size * 7.8, 1);
      bulb.add(halo);

      // Delicate brass suspension rod extending upward
      const rodLen = 10 - y;
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, rodLen, 6),
        rodMat
      );
      rod.position.set(x, y + rodLen / 2, z);

      bulb.userData = { baseY: y, phase: Math.random() * Math.PI * 2, speed: 0.6 + Math.random() * 0.8 };
      otb.add(bulb, rod);
      this.lanternMeshes.push(bulb);
    }

    this.scene.add(otb);
  }

  // --- CHAPTER 5: 3D Procedural Connaught Place Concentric Miniature ---
  buildConnaughtCircle() {
    const mapGroup = new THREE.Group();
    mapGroup.position.set(0, 0.08, -88);
    this.cpGroup = mapGroup;

    // Dark obsidian architectural plinth
    const baseDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(12.2, 12.6, 0.22, 72),
      new THREE.MeshStandardMaterial({
        color: 0x16120f,
        roughness: 0.58,
        metalness: 0.3,
      })
    );
    baseDisc.position.y = -0.11;
    mapGroup.add(baseDisc);

    // Subtle brass rim around plinth
    const outerRim = new THREE.Mesh(
      new THREE.TorusGeometry(12.2, 0.045, 10, 96),
      this.matBrass
    );
    outerRim.rotation.x = Math.PI / 2;
    outerRim.position.y = 0.01;
    mapGroup.add(outerRim);

    // Central Park lawn disc (muted olive-slate so brass shines without neon!)
    const park = new THREE.Mesh(
      new THREE.CylinderGeometry(2.35, 2.35, 0.08, 48),
      new THREE.MeshStandardMaterial({
        color: 0x202821,
        roughness: 0.86,
      })
    );
    park.position.y = 0.04;
    mapGroup.add(park);

    // Concentric Connaught Place brass street rings
    [2.55, 3.65, 5.25, 7.6].forEach((r, idx) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, idx === 1 ? 0.04 : 0.025, 10, 88),
        idx === 1 ? this.matBrass : new THREE.MeshStandardMaterial({
          color: 0x8f7449,
          metalness: 0.65,
          roughness: 0.4,
          transparent: true,
          opacity: 0.72,
        })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.03;
      mapGroup.add(ring);
    });

    // 8 iconic radial roads radiating from Inner Circle (Janpath, Sansad Marg, etc.)
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const road = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 0.02, 7.8),
        new THREE.MeshStandardMaterial({ color: 0x453a2e, roughness: 0.65 })
      );
      road.position.set(Math.sin(ang) * 6.5, 0.02, Math.cos(ang) * 6.5);
      road.rotation.y = ang;
      mapGroup.add(road);
    }

    // Iconic white Georgian curved colonnade block segments (Inner & Outer Circle)
    const innerBlockMat = new THREE.MeshStandardMaterial({
      color: 0xdfd3c0,
      roughness: 0.6,
      metalness: 0.08,
    });
    const outerBlockMat = new THREE.MeshStandardMaterial({
      color: 0x998c7c,
      roughness: 0.72,
      metalness: 0.08,
    });

    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      if (i % 2 === 0) {
        // Inner Circle blocks
        const b = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.56, 0.72), innerBlockMat);
        b.position.set(Math.sin(ang) * 4.45, 0.28, Math.cos(ang) * 4.45);
        b.rotation.y = ang;
        mapGroup.add(b);
      }
      // Outer Circle blocks
      const ob = new THREE.Mesh(
        new THREE.BoxGeometry(1.45, 0.44 + (i % 3) * 0.14, 0.86),
        outerBlockMat
      );
      ob.position.set(Math.sin(ang + 0.18) * 6.45, 0.22 + (i % 3) * 0.07, Math.cos(ang + 0.18) * 6.45);
      ob.rotation.y = ang + 0.18;
      mapGroup.add(ob);
    }

    // HOTEL CORUS B-49 BEACON (Glowing Golden Pillar & Expanding Ring)
    this.corusOrigin = new THREE.Vector3(-1.3, 0.35, 4.1);
    const beaconPin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.22, 1.35, 16),
      this.matBrass
    );
    beaconPin.position.set(this.corusOrigin.x, 0.68, this.corusOrigin.z);
    const beaconOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 18, 18),
      this.matAmberGlow
    );
    beaconOrb.position.set(this.corusOrigin.x, 1.52, this.corusOrigin.z);
    const beaconHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: 0xffd27a,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    beaconHalo.scale.set(2.8, 2.8, 1);
    beaconOrb.add(beaconHalo);

    this.pulseRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.03, 10, 48),
      new THREE.MeshBasicMaterial({
        color: 0xffd27a,
        transparent: true,
        opacity: 0.8,
      })
    );
    this.pulseRing.rotation.x = Math.PI / 2;
    this.pulseRing.position.set(this.corusOrigin.x, 0.08, this.corusOrigin.z);

    mapGroup.add(beaconPin, beaconOrb, this.pulseRing);

    // Interactive Landmark Pins & Curved Sightline Arcs from B-49
    LANDMARKS.forEach((lm) => {
      const pin = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.22, 0),
        new THREE.MeshStandardMaterial({
          color: 0xd1a862,
          emissive: 0x6b4714,
          emissiveIntensity: 0.35,
          metalness: 0.75,
          roughness: 0.25,
        })
      );
      pin.position.set(lm.pos.x, 0.55, lm.pos.z);
      mapGroup.add(pin);
      this.landmarkMeshes.push(pin);

      // Curved quadratic sightline arc connecting B-49 to landmark
      const mid = new THREE.Vector3()
        .addVectors(this.corusOrigin, lm.pos)
        .multiplyScalar(0.5);
      mid.y = 1.65 + this.corusOrigin.distanceTo(lm.pos) * 0.2;

      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(this.corusOrigin.x, 1.35, this.corusOrigin.z),
        mid,
        new THREE.Vector3(lm.pos.x, 0.55, lm.pos.z)
      );
      const pts = curve.getPoints(36);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xffd284,
        transparent: true,
        opacity: 0.14,
      });
      const arc = new THREE.Line(lineGeo, lineMat);
      mapGroup.add(arc);
      this.landmarkArcs.push(arc);
    });

    this.scene.add(mapGroup);
  }

  // --- Atmospheric Golden Dust Motes ---
  buildAtmosphericMotes() {
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 1] = 0.5 + Math.random() * 14;
      positions[i * 3 + 2] = 18 - Math.random() * 116;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      map: this.glowTex,
      color: 0xeec680,
      size: 0.26,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.motes = new THREE.Points(geo, mat);
    this.scene.add(this.motes);
  }

  highlightLandmark(index) {
    this.activeLandmarkIndex = index;
    const lm = LANDMARKS[index];
    if (!lm) return;

    // Update DOM readout
    const kicker = document.getElementById('pin-kicker');
    const title = document.getElementById('pin-title');
    const detail = document.getElementById('pin-detail');
    if (kicker) kicker.textContent = lm.kicker;
    if (title) title.textContent = lm.name;
    if (detail) detail.textContent = lm.detail;

    document.querySelectorAll('.landmark-item').forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === index);
    });

    // Highlight 3D sightline arc & pin
    this.landmarkArcs.forEach((arc, idx) => {
      arc.material.opacity = idx === index ? 0.92 : 0.14;
    });
    this.landmarkMeshes.forEach((pin, idx) => {
      pin.scale.setScalar(idx === index ? 1.55 : 1.0);
      pin.material.emissiveIntensity = idx === index ? 1.6 : 0.25;
    });
  }

  // --------------------------------------------------------------------------
  // 4. UI, SUITES, BOOKING DRAWER & MICRO-INTERACTIONS
  // --------------------------------------------------------------------------
  initUI() {
    // Default booking dates (tomorrow → +2 nights)
    const checkinInput = document.getElementById('booking-checkin');
    const checkoutInput = document.getElementById('booking-checkout');
    const fmt = (d) => d.toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const out = new Date(tomorrow);
    out.setDate(out.getDate() + 2);
    if (checkinInput && checkoutInput) {
      checkinInput.min = fmt(new Date());
      checkinInput.value = fmt(tomorrow);
      checkoutInput.min = fmt(tomorrow);
      checkoutInput.value = fmt(out);
    }

    // Room Selector Switcher
    const switchSuite = (key) => {
      const data = SUITES[key];
      if (!data) return;

      document.querySelectorAll('.suite-tab').forEach((el) => {
        const active = el.dataset.suite === key;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('.strip-card').forEach((el) => {
        el.classList.toggle('is-active', el.dataset.suite === key);
      });
      document.querySelectorAll('[data-suite-img]').forEach((img) => {
        img.classList.toggle('is-active', img.dataset.suiteImg === key);
      });

      document.getElementById('suite-name').textContent = data.name;
      document.getElementById('suite-price').textContent = `₹${data.price.toLocaleString('en-IN')}`;
      document.getElementById('suite-tag').textContent = data.tag;
      document.getElementById('suite-size').textContent = data.size;
      document.getElementById('suite-desc').textContent = data.desc;

      const list = document.getElementById('suite-amenities');
      list.innerHTML = data.amenities.map((a) => `<li>${a}</li>`).join('');

      const btn = document.getElementById('suite-reserve-btn');
      btn.textContent = `Reserve ${data.name}`;
      btn.setAttribute('data-open-booking', data.name);
    };

    document.querySelectorAll('[data-suite]').forEach((el) => {
      el.addEventListener('click', () => switchSuite(el.dataset.suite));
    });

    // Landmark Hover / Click
    document.querySelectorAll('.landmark-item').forEach((btn) => {
      const idx = Number(btn.dataset.landmark);
      btn.addEventListener('mouseenter', () => this.highlightLandmark(idx));
      btn.addEventListener('click', () => this.highlightLandmark(idx));
    });

    // Smooth chapter rail clicks
    this.railItems.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Mobile nav toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const closeMobileNav = () => {
      menuToggle.classList.remove('is-open');
      mobileNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    };
    menuToggle?.addEventListener('click', () => {
      const open = !mobileNav.classList.contains('is-open');
      menuToggle.classList.toggle('is-open', open);
      mobileNav.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileNav.setAttribute('aria-hidden', String(!open));
    });
    document.querySelectorAll('[data-mobile-link]').forEach((a) => a.addEventListener('click', closeMobileNav));

    // Gentle 3D card tilt on editorial frames
    if (!this.reducedMotion) {
      document.querySelectorAll('[data-tilt]').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(900px) rotateY(${x * 5.5}deg) rotateX(${-y * 4.5}deg)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    }

    // Booking Drawer Controls
    const modal = document.getElementById('booking-modal');
    const form = document.getElementById('booking-form');
    const confirmBox = document.getElementById('booking-confirm');
    const errorBox = document.getElementById('booking-error');
    const roomSelect = document.getElementById('booking-room');
    const roomsCount = document.getElementById('booking-rooms-count');

    const updateEstimate = () => {
      const selected = roomSelect.options[roomSelect.selectedIndex];
      const rate = Number(selected?.dataset.rate || 3986);
      const cIn = new Date(checkinInput.value);
      const cOut = new Date(checkoutInput.value);
      const diffMs = cOut - cIn;
      const nights = Number.isFinite(diffMs) && diffMs > 0 ? Math.round(diffMs / 86400000) : 1;
      const qty = Number(roomsCount.value || 1);
      const total = rate * nights * qty;

      document.getElementById('est-summary').textContent =
        `${roomSelect.value} × ${nights} night${nights > 1 ? 's' : ''}${qty > 1 ? ` × ${qty}` : ''}`;
      document.getElementById('est-base').textContent = `₹${total.toLocaleString('en-IN')}`;
      document.getElementById('est-total').textContent = `₹${total.toLocaleString('en-IN')}`;
      return { nights, qty, total };
    };

    const openBooking = (roomName) => {
      closeMobileNav();
      if (roomName) roomSelect.value = roomName;
      form.style.display = 'block';
      confirmBox.classList.remove('is-visible');
      errorBox.classList.remove('is-visible');
      updateEstimate();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    };

    const closeBooking = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    };

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-booking]');
      if (trigger) {
        openBooking(trigger.getAttribute('data-open-booking'));
      }
    });

    document.getElementById('booking-close-btn')?.addEventListener('click', closeBooking);
    document.getElementById('confirm-done-btn')?.addEventListener('click', closeBooking);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeBooking();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeBooking();
    });

    [roomSelect, checkinInput, checkoutInput, roomsCount].forEach((el) =>
      el?.addEventListener('change', updateEstimate)
    );

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('booking-name').value.trim();
      const email = document.getElementById('booking-email').value.trim();
      const phone = document.getElementById('booking-phone').value.trim();
      const cIn = new Date(checkinInput.value);
      const cOut = new Date(checkoutInput.value);

      if (!name || !email || !phone) {
        errorBox.textContent = 'Please complete your name, email address, and phone number.';
        errorBox.classList.add('is-visible');
        return;
      }
      if (!email.includes('@')) {
        errorBox.textContent = 'Please enter a valid email address.';
        errorBox.classList.add('is-visible');
        return;
      }
      if (cOut <= cIn) {
        errorBox.textContent = 'Check-out date must be after check-in date.';
        errorBox.classList.add('is-visible');
        return;
      }

      errorBox.classList.remove('is-visible');
      const { nights, qty, total } = updateEstimate();
      const refNum = Math.floor(1000 + Math.random() * 9000);
      document.getElementById('confirm-ref').textContent = `CRS-2026-${refNum}`;
      document.getElementById('confirm-summary').textContent =
        `Thank you, ${name}. Your inquiry for ${qty} × ${roomSelect.value} (${nights} night${nights > 1 ? 's' : ''}, est. ₹${total.toLocaleString('en-IN')}) has been logged for our Connaught Place front desk.`;

      form.style.display = 'none';
      confirmBox.classList.add('is-visible');
    });

    // Reveal IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    // Immediately show above-the-fold hero content
    document.querySelectorAll('#chapter-arrival .reveal').forEach((el) => {
      el.classList.add('is-visible');
    });
  }

  bindEvents() {
    window.addEventListener('scroll', () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      this.targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      this.header?.classList.toggle('is-scrolled', window.scrollY > 48);
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
      this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    window.addEventListener('resize', () => {
      if (!this.hasWebGL) return;
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  finishPreloader() {
    // Open curtain swiftly once first frame is ready
    requestAnimationFrame(() => {
      setTimeout(() => {
        this.preloader?.classList.add('is-done');
      }, 420);
    });
  }

  updateChapterIndicators() {
    const midY = window.innerHeight * 0.42;
    let activeIdx = 0;

    this.chapters.forEach((ch, idx) => {
      const rect = ch.getBoundingClientRect();
      if (rect.top <= midY && rect.bottom >= midY * 0.4) {
        activeIdx = idx;
      }
    });

    const activeChapter = this.chapters[activeIdx];
    if (activeChapter && this.hudChapter) {
      this.hudChapter.textContent = activeChapter.dataset.chapterName || '';
    }

    this.railItems.forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === activeIdx);
    });

    const activeId = activeChapter?.id;
    this.navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.chapterLink === activeId);
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;
    const damp = this.reducedMotion ? 1 : 1 - Math.exp(-5.2 * dt);

    // Smooth damped scroll progress
    this.smoothScroll += (this.targetScroll - this.smoothScroll) * damp;
    this.smoothMouseX += (this.mouseX - this.smoothMouseX) * (1 - Math.exp(-3.4 * dt));
    this.smoothMouseY += (this.mouseY - this.smoothMouseY) * (1 - Math.exp(-3.4 * dt));

    // Update top progress hairline & hero photo veil fade
    if (this.progressBar) {
      this.progressBar.style.transform = `scaleX(${this.smoothScroll.toFixed(4)})`;
    }
    if (this.heroBackdrop) {
      const fade = Math.max(0, 1 - this.smoothScroll * 4.2);
      this.heroBackdrop.style.opacity = (fade * 0.34).toFixed(3);
      this.heroBackdrop.style.transform = `scale(${(1 + this.smoothScroll * 0.25).toFixed(3)})`;
    }

    this.updateChapterIndicators();

    if (!this.hasWebGL) return;

    const p = this.smoothScroll;

    // 1. Camera glide along choreographed spline + gentle pointer parallax
    const camPos = this.cameraCurve.getPointAt(p);
    const lookPos = this.lookCurve.getPointAt(p);

    if (!this.reducedMotion) {
      camPos.x += this.smoothMouseX * 0.65;
      camPos.y += -this.smoothMouseY * 0.38;
      // Subtle organic breath
      camPos.y += Math.sin(elapsed * 0.55) * 0.06;
    }

    this.camera.position.copy(camPos);
    this.camera.lookAt(lookPos);

    // 2. Dynamic architectural lighting & fog mood shifts across chapters
    // Dusk Indigo/Obsidian (Arrival) -> Warm Sandstone (Sanctuary) -> Amber Copper (OTB) -> Deep Twilight (Circle)
    const otbWeight = Math.max(0, 1 - Math.abs(p - 0.68) / 0.19);
    const circleWeight = Math.max(0, Math.min(1, (p - 0.72) / 0.16));

    this.otbLight.intensity = 38 * otbWeight;
    this.portalLight.intensity = 32 * Math.max(0.25, 1 - p * 1.4);
    this.scene.fog.density = 0.024 - circleWeight * 0.011;

    const duskBg = new THREE.Color('#0f0c0a');
    const amberBg = new THREE.Color('#191009');
    const circleBg = new THREE.Color('#0c0e12');
    const targetBg = duskBg.clone().lerp(amberBg, otbWeight * 0.9).lerp(circleBg, circleWeight * 0.85);
    this.scene.background.copy(targetBg);
    this.scene.fog.color.copy(targetBg);

    // 3. Secondary 3D life: orbital brass rings, floating gallery frames, OTB lanterns, CP beacon
    if (!this.reducedMotion) {
      this.orbitalRings.forEach((ring) => {
        const { speedX, speedY } = ring.userData;
        ring.rotation.x += speedX * dt;
        ring.rotation.y += speedY * dt;
      });

      this.galleryFrames.forEach((frame) => {
        frame.position.y = frame.userData.baseY + Math.sin(elapsed * 0.8 + frame.userData.phase) * 0.14;
      });

      this.lanternMeshes.forEach((bulb) => {
        bulb.position.y = bulb.userData.baseY + Math.sin(elapsed * bulb.userData.speed + bulb.userData.phase) * 0.08;
      });

      if (this.pulseRing) {
        const s = 1 + ((elapsed * 0.65) % 1) * 2.4;
        this.pulseRing.scale.setScalar(s);
        this.pulseRing.material.opacity = 0.85 * (1 - ((elapsed * 0.65) % 1));
      }

      this.landmarkMeshes.forEach((pin, idx) => {
        pin.rotation.y += dt * (idx === this.activeLandmarkIndex ? 1.8 : 0.7);
      });

      if (this.cpGroup) {
        this.cpGroup.rotation.y = Math.sin(elapsed * 0.14) * 0.09 + this.smoothMouseX * 0.06;
      }

      if (this.motes) {
        this.motes.rotation.y = elapsed * 0.012;
        this.motes.position.y = Math.sin(elapsed * 0.25) * 0.35;
      }
    }

    this.renderer.render(this.scene, this.camera);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new CorusExperience();
});
