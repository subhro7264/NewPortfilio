import { useEffect, useMemo, useRef, useState } from 'react';
import { PROJECTS as FALLBACK_PROJECTS } from './constants/projects';
import { fetchProjects } from './services/api';
import { useKeyboardNav } from './hooks/useKeyboardNav';
import SpatialWorld3D from './components/three/SpatialWorld3D';
import TopNavHUD from './components/hud/TopNavHUD';
import ZoneRail from './components/hud/ZoneRail';
import BottomFooter from './components/hud/BottomFooter';
import IntroOverlay from './components/zones/IntroOverlay';
import SkillsOverlay from './components/zones/SkillsOverlay';
import ProjectsHUD from './components/zones/ProjectsHUD';
import ContactOverlay from './components/zones/ContactOverlay';
import ProjectDrawer from './components/common/ProjectDrawer';

export default function App() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [activeZone, setActiveZone] = useState(0);
  const [isFreeRoam, setIsFreeRoam] = useState(false);
  const [category, setCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);

  const resetViewRef = useRef(() => {});
  const activeZoneRef = useRef(activeZone);
  activeZoneRef.current = activeZone;

  useEffect(() => {
    let mounted = true;
    fetchProjects('All')
      .then((data) => {
        if (mounted && Array.isArray(data) && data.length > 0) setProjects(data);
      })
      .catch(() => {
        // Gracefully stay on local fallback projects when backend is offline
      });
    return () => {
      mounted = false;
    };
  }, []);

  const filteredProjects = useMemo(
    () => (category === 'All' ? projects : projects.filter((p) => p.category === category)),
    [projects, category]
  );

  const filteredCountRef = useRef(filteredProjects.length);
  filteredCountRef.current = filteredProjects.length;

  const stepProject = (dir) => {
    const len = filteredCountRef.current;
    if (len > 0) setActiveIndex((i) => (((i + dir) % len) + len) % len);
  };

  useKeyboardNav({
    activeZoneRef,
    filteredCountRef,
    onZoneChange: setActiveZone,
    onStepProject: stepProject,
    onEscape: () => setSelected(null),
  });

  const jumpToZone = (zoneId) => {
    setActiveZone(zoneId);
    setSelected(null);
  };

  return (
    <div className="relative w-screen h-screen bg-[#09090B] text-[#FAFAFA] overflow-hidden select-none font-sans">
      <SpatialWorld3D
        activeZone={activeZone}
        isFreeRoam={isFreeRoam}
        projects={filteredProjects}
        activeIndex={activeIndex}
        selected={selected}
        onSelectProject={setSelected}
        onStepProject={stepProject}
        onZoneChange={setActiveZone}
        onHoverSkill={setActiveSkill}
        onExitFreeRoam={() => setIsFreeRoam(false)}
        onRegisterReset={(fn) => {
          resetViewRef.current = fn;
        }}
      />

      <TopNavHUD
        activeZone={activeZone}
        onJump={jumpToZone}
        isFreeRoam={isFreeRoam}
        onToggleRoam={() => setIsFreeRoam((p) => !p)}
        onReset={() => resetViewRef.current()}
      />

      {activeZone === 0 && <IntroOverlay onJump={jumpToZone} />}
      {activeZone === 1 && <SkillsOverlay activeSkill={activeSkill} onJump={jumpToZone} />}
      {activeZone === 2 && (
        <ProjectsHUD
          category={category}
          onCategoryChange={(cat) => {
            setCategory(cat);
            setActiveIndex(0);
          }}
          projects={filteredProjects}
          activeIndex={activeIndex}
          onStep={stepProject}
          onInspect={() => setSelected(filteredProjects[activeIndex])}
        />
      )}
      {activeZone === 3 && <ContactOverlay onJump={jumpToZone} />}

      <ZoneRail activeZone={activeZone} onJump={jumpToZone} />
      <ProjectDrawer project={selected} onClose={() => setSelected(null)} />
      <BottomFooter activeZone={activeZone} />
    </div>
  );
}
