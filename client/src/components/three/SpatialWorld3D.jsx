import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ZONES } from '../../constants/zones';
import { SKILLS } from '../../constants/skills';
import {
  createHoloBannerTexture,
  createMonolithTexture,
  createSkillLabel,
} from '../../utils/threeTextures';

export default function SpatialWorld3D({
  activeZone,
  isFreeRoam,
  projects,
  activeIndex,
  selected,
  onSelectProject,
  onStepProject,
  onZoneChange,
  onHoverSkill,
  onExitFreeRoam,
  onRegisterReset,
}) {
  const containerRef = useRef(null);
  const rebuildGalleryRef = useRef(() => {});

  const stateRef = useRef({
    activeZone,
    isFreeRoam,
    projects,
    activeIndex,
    selected,
  });

  useEffect(() => {
    stateRef.current.activeZone = activeZone;
  }, [activeZone]);

  useEffect(() => {
    stateRef.current.isFreeRoam = isFreeRoam;
  }, [isFreeRoam]);

  useEffect(() => {
    stateRef.current.projects = projects;
    rebuildGalleryRef.current(projects);
  }, [projects]);

  useEffect(() => {
    stateRef.current.activeIndex = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    stateRef.current.selected = selected;
  }, [selected]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#09090B', 0.02);

    const camera = new THREE.PerspectiveCamera(
      54,
      container.clientWidth / container.clientHeight,
      0.1,
      220
    );
    camera.position.set(0, 2.8, 18);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor('#09090B', 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Carbon Obsidian + Indigo / Violet / Emerald lighting
    scene.add(new THREE.AmbientLight('#FAFAFA', 0.42));
    const l1 = new THREE.PointLight('#6366F1', 2.8, 48);
    l1.position.set(6, 5, 7);
    scene.add(l1);
    const l2 = new THREE.PointLight('#A855F7', 2.2, 48);
    l2.position.set(-6, 4, -24);
    scene.add(l2);
    const l3 = new THREE.PointLight('#6366F1', 2.4, 48);
    l3.position.set(0, 5, -52);
    scene.add(l3);
    const l4 = new THREE.PointLight('#10B981', 2.0, 48);
    l4.position.set(2, 4, -84);
    scene.add(l4);

    // Starfield
    const starCount = 2600;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color('#6366F1'),
      new THREE.Color('#A855F7'),
      new THREE.Color('#10B981'),
      new THREE.Color('#FAFAFA'),
    ];
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 90;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 46;
      starPos[i * 3 + 2] = 20 - Math.random() * 140;
      const c = palette[Math.floor(Math.random() * palette.length)];
      starCol[i * 3] = c.r;
      starCol[i * 3 + 1] = c.g;
      starCol[i * 3 + 2] = c.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starField = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ size: 0.13, vertexColors: true, transparent: true, opacity: 0.85 })
    );
    scene.add(starField);

    // Connecting spatial rail + floor grid
    const railGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, -3.4, 10),
      new THREE.Vector3(0, -3.4, -104),
    ]);
    scene.add(
      new THREE.Line(railGeo, new THREE.LineBasicMaterial({ color: '#6366F1', transparent: true, opacity: 0.3 }))
    );

    const galleryGrid = new THREE.GridHelper(34, 34, '#27272A', '#18181B');
    galleryGrid.position.set(0, -2.65, -58);
    galleryGrid.material.transparent = true;
    galleryGrid.material.opacity = 0.6;
    scene.add(galleryGrid);

    /* Zone 1: Intro Portal */
    const introGroup = new THREE.Group();
    introGroup.position.set(...ZONES[0].origin);
    scene.add(introGroup);

    const introCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.45, 0),
      new THREE.MeshStandardMaterial({
        color: '#6366F1',
        emissive: '#4F46E5',
        emissiveIntensity: 0.72,
        roughness: 0.14,
        metalness: 0.92,
      })
    );
    introCore.position.y = 1.05;
    introGroup.add(introCore);

    const wireShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.25, 1),
      new THREE.MeshBasicMaterial({ color: '#A855F7', wireframe: true, transparent: true, opacity: 0.25 })
    );
    wireShell.position.y = 1.05;
    introGroup.add(wireShell);

    const introRings = [wireShell];
    for (let i = 0; i < 3; i++) {
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(3.15 + i * 0.72, 0.03, 16, 100),
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? '#6366F1' : '#A855F7',
          transparent: true,
          opacity: 0.42,
        })
      );
      torus.position.y = 1.05;
      torus.rotation.x = Math.PI / (2 + i * 0.42);
      torus.rotation.y = i * 0.6;
      introGroup.add(torus);
      introRings.push(torus);
    }

    const holoBanner = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 1.65),
      new THREE.MeshBasicMaterial({
        map: createHoloBannerTexture('SUBHRO HAZRA', 'MERN STACK DEVELOPER'),
        transparent: true,
        side: THREE.DoubleSide,
      })
    );
    holoBanner.position.set(0, 4.15, -0.5);
    introGroup.add(holoBanner);

    /* Zone 2: Tech Constellation */
    const skillGroup = new THREE.Group();
    skillGroup.position.set(...ZONES[1].origin);
    scene.add(skillGroup);

    const skillMeshes = [];
    SKILLS.forEach((sk) => {
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(sk.name === 'Gemini AI' ? 0.56 : 0.36, 28, 28),
        new THREE.MeshStandardMaterial({
          color: sk.color,
          emissive: sk.color,
          emissiveIntensity: 0.65,
          roughness: 0.2,
          metalness: 0.75,
        })
      );
      node.position.set(...sk.pos);
      node.userData = { skill: sk };
      skillGroup.add(node);
      skillMeshes.push(node);

      const lbl = createSkillLabel(sk.name, sk.color);
      lbl.position.set(sk.pos[0], sk.pos[1] + 0.78, sk.pos[2]);
      skillGroup.add(lbl);
    });

    const constLineMat = new THREE.LineBasicMaterial({ color: '#818CF8', transparent: true, opacity: 0.28 });
    for (let i = 0; i < SKILLS.length; i++) {
      for (let j = i + 1; j < SKILLS.length; j++) {
        const v1 = new THREE.Vector3(...SKILLS[i].pos);
        const v2 = new THREE.Vector3(...SKILLS[j].pos);
        if (v1.distanceTo(v2) < 4.5 || SKILLS[i].name === 'Gemini AI' || SKILLS[j].name === 'Gemini AI') {
          skillGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([v1, v2]), constLineMat));
        }
      }
    }

    /* Zone 3: 3D Orbital Project Gallery */
    const galleryGroup = new THREE.Group();
    galleryGroup.position.set(...ZONES[2].origin);
    scene.add(galleryGroup);

    const stageOuterRing = new THREE.Mesh(
      new THREE.RingGeometry(5.6, 5.75, 96),
      new THREE.MeshBasicMaterial({ color: '#6366F1', transparent: true, opacity: 0.28, side: THREE.DoubleSide })
    );
    stageOuterRing.rotation.x = -Math.PI / 2;
    stageOuterRing.position.set(0, -2.55, 0);
    galleryGroup.add(stageOuterRing);

    const stageInnerRing = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 2.72, 64),
      new THREE.MeshBasicMaterial({ color: '#A855F7', transparent: true, opacity: 0.35, side: THREE.DoubleSide })
    );
    stageInnerRing.rotation.x = -Math.PI / 2;
    stageInnerRing.position.set(0, -2.52, 0);
    galleryGroup.add(stageInnerRing);

    const cardsContainer = new THREE.Group();
    galleryGroup.add(cardsContainer);

    let projectCards = [];
    const buildGallery = (list) => {
      while (cardsContainer.children.length > 0) {
        const child = cardsContainer.children[0];
        if (child.geometry) child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
        cardsContainer.remove(child);
      }
      projectCards = [];
      const radius = 5.4;
      list.forEach((proj, idx) => {
        const angle = (idx / Math.max(list.length, 1)) * Math.PI * 2;
        const cardGeo = new THREE.BoxGeometry(3.0, 4.0, 0.14);
        const tex = createMonolithTexture(proj, idx);
        const sideMat = new THREE.MeshStandardMaterial({
          color: '#18181B',
          emissive: proj.accentColor,
          emissiveIntensity: 0.22,
          metalness: 0.85,
          roughness: 0.25,
        });
        const faceMat = new THREE.MeshBasicMaterial({ map: tex });
        const mesh = new THREE.Mesh(cardGeo, [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]);
        mesh.position.set(Math.sin(angle) * radius, 0.35, Math.cos(angle) * radius);
        mesh.lookAt(0, 0.35, 0);
        mesh.rotateY(Math.PI);
        mesh.userData = { project: proj, idx };
        cardsContainer.add(mesh);
        projectCards.push(mesh);
      });
    };

    rebuildGalleryRef.current = buildGallery;
    buildGallery(stateRef.current.projects);

    /* Zone 4: Contact Signal Beacon */
    const beaconGroup = new THREE.Group();
    beaconGroup.position.set(1.8, -1.6, -88);
    scene.add(beaconGroup);

    const tower = new THREE.Mesh(
      new THREE.ConeGeometry(1.15, 4.9, 6),
      new THREE.MeshStandardMaterial({
        color: '#09090B',
        emissive: '#10B981',
        emissiveIntensity: 0.38,
        wireframe: true,
      })
    );
    tower.position.y = 2.45;
    beaconGroup.add(tower);

    const beaconOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 24, 24),
      new THREE.MeshBasicMaterial({ color: '#10B981' })
    );
    beaconOrb.position.y = 5.05;
    beaconGroup.add(beaconOrb);

    const beaconWaves = [];
    for (let i = 0; i < 3; i++) {
      const wave = new THREE.Mesh(
        new THREE.TorusGeometry(0.8, 0.04, 12, 64),
        new THREE.MeshBasicMaterial({ color: '#10B981', transparent: true, opacity: 0.65 })
      );
      wave.position.y = 5.05;
      wave.rotation.x = Math.PI / 2;
      wave.userData = { phase: (i * Math.PI * 2) / 3 };
      beaconGroup.add(wave);
      beaconWaves.push(wave);
    }

    // Interaction state
    const mouse = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    const currentLook = new THREE.Vector3(0, 0.4, 0);
    const desiredLook = new THREE.Vector3(0, 0.4, 0);

    let carouselAngle = 0;
    let isPointerDown = false;
    let dragDistance = 0;
    let startX = 0;
    let prevX = 0;
    let prevY = 0;
    let roamTheta = 0;
    let roamPhi = Math.PI / 2.25;
    let roamRadius = 11.2;
    const roamTarget = new THREE.Vector3(0, 0, 0);

    onRegisterReset(() => {
      roamTheta = 0;
      roamPhi = Math.PI / 2.25;
      roamRadius = 11.2;
      onExitFreeRoam();
    });

    const handlePointerMove = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      if (isPointerDown) {
        const dx = clientX - prevX;
        const dy = clientY - prevY;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        if (stateRef.current.isFreeRoam) {
          roamTheta -= dx * 0.007;
          roamPhi = Math.max(0.2, Math.min(Math.PI - 0.2, roamPhi - dy * 0.007));
        }
        prevX = clientX;
        prevY = clientY;
      }

      raycaster.setFromCamera(mouse, camera);
      if (stateRef.current.activeZone === 1) {
        const hits = raycaster.intersectObjects(skillMeshes);
        if (hits.length > 0) {
          onHoverSkill(hits[0].object.userData.skill);
          renderer.domElement.style.cursor = 'pointer';
          return;
        }
      } else if (stateRef.current.activeZone === 2) {
        const hits = raycaster.intersectObjects(projectCards);
        if (hits.length > 0) {
          renderer.domElement.style.cursor = 'pointer';
          return;
        }
      }
      renderer.domElement.style.cursor = stateRef.current.isFreeRoam ? 'grab' : 'default';
    };

    const finishPointer = (endX) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      const totalShift = endX - startX;
      if (dragDistance > 36 && stateRef.current.activeZone === 2 && !stateRef.current.isFreeRoam) {
        const len = stateRef.current.projects.length;
        if (len > 1 && Math.abs(totalShift) > 25) {
          onStepProject(totalShift < 0 ? 1 : -1);
        }
      } else if (dragDistance < 10 && !stateRef.current.isFreeRoam && stateRef.current.activeZone === 2) {
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(projectCards);
        if (hits.length > 0) {
          const { project, idx } = hits[0].object.userData;
          if (idx === stateRef.current.activeIndex) {
            onSelectProject(project);
          } else {
            onStepProject(idx - stateRef.current.activeIndex);
          }
        }
      }
    };

    const onMouseDown = (e) => {
      isPointerDown = true;
      dragDistance = 0;
      startX = e.clientX;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMouseMove = (e) => handlePointerMove(e.clientX, e.clientY);
    const onMouseUp = (e) => finishPointer(e.clientX);

    const onTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      isPointerDown = true;
      dragDistance = 0;
      startX = e.touches[0].clientX;
      prevX = e.touches[0].clientX;
      prevY = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (e.touches.length !== 1) return;
      handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchEnd = (e) => {
      const endX = e.changedTouches?.[0]?.clientX ?? startX;
      finishPointer(endX);
    };

    let scrollLock = false;
    const onWheel = (e) => {
      if (stateRef.current.selected) return;
      if (stateRef.current.isFreeRoam) {
        roamRadius = Math.max(4.5, Math.min(26, roamRadius + e.deltaY * 0.01));
        return;
      }
      if (scrollLock || Math.abs(e.deltaY) < 18) return;
      scrollLock = true;
      onZoneChange((z) => (e.deltaY > 0 ? Math.min(3, z + 1) : Math.max(0, z - 1)));
      setTimeout(() => {
        scrollLock = false;
      }, 520);
    };

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    renderer.domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    renderer.domElement.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    const scaleTargetVec = new THREE.Vector3();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      introCore.rotation.y = t * 0.6;
      introCore.rotation.x = t * 0.3;
      introRings.forEach((r, i) => {
        r.rotation.z = t * (0.2 + i * 0.08) * (i % 2 === 0 ? 1 : -1);
        r.rotation.y += 0.0025 * (i + 1);
      });

      skillGroup.rotation.y = Math.sin(t * 0.22) * 0.14;
      skillMeshes.forEach((m, i) => {
        m.position.y = SKILLS[i].pos[1] + Math.sin(t * 1.4 + i) * 0.12;
      });

      // Clockwise carousel rotation
      const len = Math.max(stateRef.current.projects.length, 1);
      const targetAngle = (stateRef.current.activeIndex / len) * Math.PI * 2;
      carouselAngle += (targetAngle - carouselAngle) * 0.08;
      cardsContainer.rotation.y = carouselAngle;
      projectCards.forEach((card, i) => {
        card.position.y = 0.35 + Math.sin(t * 1.15 + i * 0.8) * 0.1;
        const s = i === stateRef.current.activeIndex ? 1.09 : 0.92;
        scaleTargetVec.set(s, s, s);
        card.scale.lerp(scaleTargetVec, 0.1);
      });

      beaconWaves.forEach((w) => {
        const cycle = ((t * 0.9 + w.userData.phase) % (Math.PI * 2)) / (Math.PI * 2);
        const s = 0.6 + cycle * 6.2;
        w.scale.set(s, s, s);
        w.material.opacity = (1 - cycle) * 0.7;
      });

      starField.rotation.z = t * 0.008;

      const z = ZONES[stateRef.current.activeZone];
      if (stateRef.current.isFreeRoam) {
        roamTarget.lerp(new THREE.Vector3(...z.origin), 0.08);
        const tx = roamTarget.x + roamRadius * Math.sin(roamPhi) * Math.sin(roamTheta);
        const ty = roamTarget.y + roamRadius * Math.cos(roamPhi);
        const tz = roamTarget.z + roamRadius * Math.sin(roamPhi) * Math.cos(roamTheta);
        camera.position.lerp(new THREE.Vector3(tx, ty, tz), 0.08);
        camera.lookAt(roamTarget);
      } else {
        const px = mouse.x * 1.0;
        const py = mouse.y * 0.6;
        camera.position.lerp(new THREE.Vector3(z.cam[0] + px, z.cam[1] + py, z.cam[2]), 0.055);
        desiredLook.set(...z.look);
        currentLook.lerp(desiredLook, 0.07);
        camera.lookAt(currentLook);
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      renderer.domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      renderer.domElement.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 w-full h-full" />;
}
