import { useEffect, useMemo, useState } from 'react';
import { Dimensions } from 'react-native';

type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export function useResponsive() {
  const [width, setWidth] = useState(Dimensions.get('window').width);

  useEffect(() => {
    const sub = Dimensions.addEventListener('change', ({ window }) => {
      setWidth(window.width);
    });
    return () => { (sub as any)?.remove?.(); };
  }, []);

  const breakpoint: Breakpoint = useMemo(() => {
    if (width >= 1280) return 'xl';
    if (width >= 1024) return 'lg';
    if (width >= 768) return 'md';
    if (width >= 640) return 'sm';
    return 'xs';
  }, [width]);

  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;

  const responsive = <T,>(map: Partial<Record<Breakpoint, T>>): T | undefined => {
    if (breakpoint === 'xl') return map.xl ?? map.lg ?? map.md ?? map.sm ?? map.xs;
    if (breakpoint === 'lg') return map.lg ?? map.md ?? map.sm ?? map.xs;
    if (breakpoint === 'md') return map.md ?? map.sm ?? map.xs;
    if (breakpoint === 'sm') return map.sm ?? map.xs;
    return map.xs;
  };

  return { width, breakpoint, isTablet, isDesktop, responsive };
}
