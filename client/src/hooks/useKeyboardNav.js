import { useEffect } from 'react';
import { ZONES } from '../constants/zones';

export function useKeyboardNav({
  activeZoneRef,
  filteredCountRef,
  onZoneChange,
  onStepProject,
  onEscape,
}) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onEscape();
      } else if (e.key === 'ArrowDown') {
        onZoneChange((z) => Math.min(ZONES.length - 1, z + 1));
      } else if (e.key === 'ArrowUp') {
        onZoneChange((z) => Math.max(0, z - 1));
      } else if (e.key === 'ArrowRight' && activeZoneRef.current === 2) {
        if (filteredCountRef.current > 0) onStepProject(1);
      } else if (e.key === 'ArrowLeft' && activeZoneRef.current === 2) {
        if (filteredCountRef.current > 0) onStepProject(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeZoneRef, filteredCountRef, onZoneChange, onStepProject, onEscape]);
}
