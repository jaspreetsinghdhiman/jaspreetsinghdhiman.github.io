import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.171.0/build/three.module.js';

const canvas = document.querySelector('#experience-canvas');
const host = document.querySelector('#hero-stage');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas && host && !reduceMotion) {
  try {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: window.devicePixelRatio < 2 });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x091016, 0.055);
    const camera = new THREE.PerspectiveCamera(34, host.clientWidth / host.clientHeight, 0.1, 80);
    camera.position.set(0, 0.1, 8.7);

    const world = new THREE.Group();
    scene.add(world);
    scene.add(new THREE.HemisphereLight(0xc9f2e4, 0x111922, 1.6));

    const keyLight = new THREE.DirectionalLight(0xdaf5c4, 3.2);
    keyLight.position.set(-3.5, 5, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const coolLight = new THREE.PointLight(0x78a9ff, 42, 13, 2);
    coolLight.position.set(3.4, 1.8, 2.2);
    scene.add(coolLight);
    const greenLight = new THREE.PointLight(0xc9f36b, 32, 10, 2);
    greenLight.position.set(-2.7, -1.7, 2);
    scene.add(greenLight);

    const coreGroup = new THREE.Group();
    world.add(coreGroup);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xb5d9b2, metalness: 0.55, roughness: 0.19, clearcoat: 1,
      clearcoatRoughness: 0.08, iridescence: 0.9, iridescenceIOR: 1.32,
      iridescenceThicknessRange: [120, 520]
    });
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.12, 0.28, 220, 32, 2, 5), coreMaterial);
    knot.rotation.set(0.4, 0.15, -0.2);
    knot.castShadow = true;
    knot.receiveShadow = true;
    coreGroup.add(knot);

    const innerMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x203e43, metalness: 0.72, roughness: 0.17, clearcoat: 1, iridescence: 0.7
    });
    const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 2), innerMaterial);
    inner.scale.setScalar(0.93);
    inner.rotation.set(0.5, 0.2, 0.8);
    coreGroup.add(inner);

    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0xc9f36b, metalness: 0.72, roughness: 0.24,
      emissive: 0x43551e, emissiveIntensity: 0.4
    });
    const orbitA = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.018, 8, 160), ringMaterial);
    orbitA.rotation.set(1.07, 0.15, -0.37);
    coreGroup.add(orbitA);
    const orbitB = new THREE.Mesh(
      new THREE.TorusGeometry(2.2, 0.012, 8, 160),
      new THREE.MeshStandardMaterial({ color: 0x8bb5ff, metalness: 0.8, roughness: 0.3 })
    );
    orbitB.rotation.set(0.15, 1.05, 0.48);
    coreGroup.add(orbitB);

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x8eb8b5, metalness: 0.2, roughness: 0.12, transmission: 0.48,
      transparent: true, opacity: 0.8, thickness: 0.35, clearcoat: 1, clearcoatRoughness: 0.08
    });
    const cardGroup = new THREE.Group();
    cardGroup.position.set(1.7, 0.75, -0.6);
    cardGroup.rotation.set(-0.13, -0.32, -0.18);
    world.add(cardGroup);
    const cardBase = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.82, 0.08), glassMaterial);
    cardBase.castShadow = true;
    cardGroup.add(cardBase);
    const cardFrame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.44, 1.84, 0.09)),
      new THREE.LineBasicMaterial({ color: 0xc9f36b, transparent: true, opacity: 0.55 })
    );
    cardGroup.add(cardFrame);

    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 512;
    screenCanvas.height = 640;
    const screenCtx = screenCanvas.getContext('2d');
    const gradient = screenCtx.createLinearGradient(0, 0, 512, 640);
    gradient.addColorStop(0, '#1a2b31');
    gradient.addColorStop(1, '#0b151d');
    screenCtx.fillStyle = gradient;
    screenCtx.fillRect(0, 0, 512, 640);
    screenCtx.fillStyle = '#c9f36b';
    screenCtx.font = '500 20px monospace';
    screenCtx.fillText('ANJUM / BUILD 001', 38, 52);
    screenCtx.fillStyle = 'rgba(223,238,228,.55)';
    screenCtx.font = '18px monospace';
    screenCtx.fillText('const experience = {', 42, 145);
    screenCtx.fillStyle = '#8bb5ff';
    screenCtx.fillText('  design: "intentional",', 42, 196);
    screenCtx.fillStyle = '#d7e4d7';
    screenCtx.fillText('  code: "thoughtful",', 42, 247);
    screenCtx.fillStyle = '#c9f36b';
    screenCtx.fillText('  outcome: "memorable"', 42, 298);
    screenCtx.fillStyle = 'rgba(223,238,228,.55)';
    screenCtx.fillText('};', 42, 349);
    screenCtx.fillStyle = 'rgba(139,181,255,.8)';
    screenCtx.fillRect(42, 425, 310, 5);
    screenCtx.fillStyle = 'rgba(201,243,107,.8)';
    screenCtx.fillRect(42, 451, 205, 5);
    screenCtx.fillStyle = 'rgba(223,238,228,.22)';
    screenCtx.fillRect(42, 477, 265, 5);
    screenCtx.fillRect(42, 503, 170, 5);
    screenCtx.fillStyle = 'rgba(201,243,107,.75)';
    screenCtx.beginPath();
    screenCtx.arc(438, 53, 9, 0, Math.PI * 2);
    screenCtx.fill();

    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.31, 1.64),
      new THREE.MeshBasicMaterial({ map: screenTexture, transparent: true })
    );
    screen.position.z = 0.046;
    cardGroup.add(screen);

    const secondCard = new THREE.Group();
    secondCard.position.set(-2.0, -0.8, -0.55);
    secondCard.rotation.set(0.22, 0.25, 0.14);
    world.add(secondCard);
    const badge = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.88, 0.09),
      new THREE.MeshPhysicalMaterial({
        color: 0x243a36, metalness: 0.3, roughness: 0.2, transmission: 0.22,
        transparent: true, opacity: 0.95, clearcoat: 1
      })
    );
    badge.castShadow = true;
    secondCard.add(badge);
    const badgeEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.37, 0.9, 0.1)),
      new THREE.LineBasicMaterial({ color: 0x8bb5ff, transparent: true, opacity: 0.68 })
    );
    secondCard.add(badgeEdge);

    const badgeCanvas = document.createElement('canvas');
    badgeCanvas.width = 512;
    badgeCanvas.height = 330;
    const badgeCtx = badgeCanvas.getContext('2d');
    badgeCtx.clearRect(0, 0, 512, 330);
    badgeCtx.fillStyle = '#c9f36b';
    badgeCtx.font = '500 24px monospace';
    badgeCtx.fillText('STACK / 04', 34, 55);
    badgeCtx.fillStyle = '#edf5e9';
    badgeCtx.font = '600 48px sans-serif';
    badgeCtx.fillText('MERN', 34, 144);
    badgeCtx.fillStyle = 'rgba(237,245,233,.63)';
    badgeCtx.font = '18px monospace';
    badgeCtx.fillText('FULL-STACK DEVELOPMENT', 34, 195);
    const badgeTexture = new THREE.CanvasTexture(badgeCanvas);
    badgeTexture.colorSpace = THREE.SRGBColorSpace;
    const badgePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.27, 0.82),
      new THREE.MeshBasicMaterial({ map: badgeTexture, transparent: true })
    );
    badgePlane.position.z = 0.051;
    secondCard.add(badgePlane);

    const smallSpheres = [];
    const sphereGeometry = new THREE.SphereGeometry(0.11, 24, 24);
    const sphereColors = [0xc9f36b, 0x8bb5ff, 0xc0e5cb, 0xe4ecdf];
    for (let i = 0; i < 11; i++) {
      const material = new THREE.MeshPhysicalMaterial({
        color: sphereColors[i % sphereColors.length], metalness: 0.42, roughness: 0.18, clearcoat: 1
      });
      const sphere = new THREE.Mesh(sphereGeometry, material);
      const angle = (i / 11) * Math.PI * 2;
      const radius = 2.75 + (i % 3) * 0.22;
      sphere.position.set(Math.cos(angle) * radius, Math.sin(angle * 1.4) * 1.35, Math.sin(angle) * 1.4);
      sphere.scale.setScalar(i % 3 === 0 ? 1.1 : 0.7);
      sphere.castShadow = true;
      world.add(sphere);
      smallSpheres.push({ mesh: sphere, angle, radius, offset: i * 0.73 });
    }

    const particleCount = window.innerWidth < 760 ? 360 : 720;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 3.1 + Math.random() * 2.3;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 4.8;
      particlePositions[i * 3] = Math.cos(angle) * radius;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = Math.sin(angle) * radius - 0.8;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0xb9d6c2, size: 0.018, transparent: true, opacity: 0.52, sizeAttenuation: true })
    );
    world.add(particles);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let frame = 0;
    let lastTime = 0;
    let width = host.clientWidth;
    let height = host.clientHeight;

    const onResize = () => {
      width = host.clientWidth;
      height = host.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 760 ? 1.25 : 1.65));
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };
    const onPointerMove = event => {
      const rect = host.getBoundingClientRect();
      pointer.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const resetPointer = () => { pointer.targetX = 0; pointer.targetY = 0; };
    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', resetPointer);
    window.addEventListener('resize', onResize, { passive: true });

    const animate = time => {
      frame = requestAnimationFrame(animate);
      if (time - lastTime < 1000 / 48) return;
      lastTime = time;
      pointer.x += (pointer.targetX - pointer.x) * 0.035;
      pointer.y += (pointer.targetY - pointer.y) * 0.035;
      const seconds = time * 0.001;
      coreGroup.rotation.y = seconds * 0.19 + pointer.x * 0.2;
      coreGroup.rotation.x = Math.sin(seconds * 0.28) * 0.12 + pointer.y * 0.13;
      knot.rotation.z = seconds * 0.12;
      inner.rotation.x = -seconds * 0.16;
      inner.rotation.y = seconds * 0.2;
      orbitA.rotation.z = seconds * 0.12;
      orbitB.rotation.y = seconds * -0.1;
      cardGroup.position.y = 0.75 + Math.sin(seconds * 0.75) * 0.12;
      cardGroup.rotation.y = -0.32 + pointer.x * 0.08;
      secondCard.position.y = -0.8 + Math.cos(seconds * 0.8) * 0.13;
      secondCard.rotation.z = 0.14 + pointer.x * -0.04;
      smallSpheres.forEach(item => {
        const a = item.angle + seconds * 0.09;
        item.mesh.position.x = Math.cos(a) * item.radius;
        item.mesh.position.z = Math.sin(a) * 1.45;
        item.mesh.position.y = Math.sin(a * 1.4 + item.offset) * 1.45;
      });
      particles.rotation.y = seconds * 0.018;
      world.rotation.y += (pointer.x * 0.07 - world.rotation.y) * 0.02;
      world.rotation.x += (pointer.y * -0.035 - world.rotation.x) * 0.02;
      const scrollFactor = Math.min(window.scrollY / Math.max(host.clientHeight, 1), 1);
      world.position.y = -scrollFactor * 0.65;
      world.scale.setScalar(1 - scrollFactor * 0.12);
      renderer.render(scene, camera);
    };

    let inViewport = true;
    let loopActive = false;
    const stopLoop = () => {
      loopActive = false;
      cancelAnimationFrame(frame);
    };
    const startLoop = () => {
      if (!loopActive && !document.hidden && inViewport) {
        loopActive = true;
        frame = requestAnimationFrame(animate);
      }
    };
    const viewportObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        inViewport = entry.isIntersecting;
        if (inViewport) startLoop();
        else stopLoop();
      });
    }, { threshold: 0 });
    viewportObserver.observe(host);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });
    onResize();
    startLoop();
  } catch (error) {
    canvas.style.display = 'none';
    console.warn('3D scene unavailable; using the CSS fallback.', error);
  }
}