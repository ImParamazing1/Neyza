import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './LineSidebar.css';

const FALLOFF_CURVES = {
  linear: (p: number) => p,
  smooth: (p: number) => p * p * (3 - 2 * p),
  sharp: (p: number) => p * p * p
};

export interface LineSidebarItem {
  label: string;
  to?: string;
  href?: string;
  onClick?: () => void;
}

export interface LineSidebarProps {
  items: (string | LineSidebarItem)[];
  accentColor?: string;
  accentGlow?: string;
  textColor?: string;
  markerColor?: string;
  showIndex?: boolean;
  showMarker?: boolean;
  proximityRadius?: number;
  maxShift?: number;
  falloff?: 'linear' | 'smooth' | 'sharp';
  markerLength?: number;
  markerGap?: number;
  tickScale?: number;
  scaleTick?: boolean;
  itemGap?: number;
  fontSize?: number;
  smoothing?: number;
  defaultActive?: number | null;
  controlledActiveIndex?: number | null;
  asListOnly?: boolean;
  onItemClick?: (index: number, label: string) => void;
  className?: string;
}

const LineSidebar = ({
  items = [],
  accentColor = '#3047ff',
  accentGlow = '#5e87ff',
  textColor = '#b2b2c0',
  markerColor = '#5b5d6d',
  showIndex = false,
  showMarker = true,
  proximityRadius = 96,
  maxShift = 14,
  falloff = 'smooth',
  markerLength = 32,
  markerGap = 14,
  tickScale = 0.48,
  scaleTick = true,
  itemGap = 15,
  fontSize = 0.9,
  smoothing = 110,
  defaultActive = null,
  controlledActiveIndex,
  asListOnly = false,
  onItemClick,
  className = ''
}: LineSidebarProps) => {
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const targetsRef = useRef<number[]>([]);
  const currentRef = useRef<number[]>([]);
  const hoveredIndexRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef(0);
  const [internalActiveIndex, setInternalActiveIndex] = useState<number | null>(defaultActive);

  const activeIndex = controlledActiveIndex !== undefined ? controlledActiveIndex : internalActiveIndex;
  const activeRef = useRef(activeIndex);
  const smoothingRef = useRef(smoothing);

  activeRef.current = activeIndex;
  smoothingRef.current = smoothing;

  const normalizedItems: LineSidebarItem[] = items.map(item =>
    typeof item === 'string' ? { label: item } : item
  );

  const runFrame = useCallback((now: number) => {
    const dt = Math.min((now - lastRef.current) / 1000, 0.05);
    lastRef.current = now;
    const tau = Math.max(smoothingRef.current, 1) / 1000;
    const k = 1 - Math.exp(-dt / tau);

    let moving = false;
    const itemElements = itemRefs.current;
    for (let i = 0; i < itemElements.length; i++) {
      const el = itemElements[i];
      if (!el) continue;
      const target = Math.max(
        targetsRef.current[i] || 0,
        activeRef.current === i ? 1 : 0,
        hoveredIndexRef.current === i ? 1 : 0
      );
      const cur = currentRef.current[i] || 0;
      const next = cur + (target - cur) * k;
      const settled = Math.abs(target - next) < 0.0015;
      const value = settled ? target : next;
      currentRef.current[i] = value;
      el.style.setProperty('--effect', value.toFixed(4));
      if (!settled) moving = true;
    }

    rafRef.current = moving ? requestAnimationFrame(runFrame) : null;
  }, []);

  const startLoop = useCallback(() => {
    if (rafRef.current != null) return;
    lastRef.current = performance.now();
    rafRef.current = requestAnimationFrame(runFrame);
  }, [runFrame]);

  const applyProximityAtY = useCallback(
    (pointerY: number) => {
      const ease = FALLOFF_CURVES[falloff] ?? FALLOFF_CURVES.smooth;
      const itemElements = itemRefs.current;
      for (let i = 0; i < itemElements.length; i++) {
        const el = itemElements[i];
        if (!el) continue;
        const center = el.offsetTop + el.offsetHeight / 2;
        const distance = Math.abs(pointerY - center);
        targetsRef.current[i] = ease(Math.max(0, 1 - distance / proximityRadius));
      }
      startLoop();
    },
    [falloff, proximityRadius, startLoop]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLUListElement>) => {
      const list = listRef.current;
      if (!list) return;
      const rect = list.getBoundingClientRect();
      applyProximityAtY(e.clientY - rect.top);
    },
    [applyProximityAtY]
  );

  const handlePointerLeave = useCallback(() => {
    hoveredIndexRef.current = null;
    targetsRef.current = targetsRef.current.map(() => 0);
    startLoop();
  }, [startLoop]);

  const handleItemFocus = useCallback(
    (index: number) => {
      const el = itemRefs.current[index];
      if (!el) return;
      hoveredIndexRef.current = index;
      applyProximityAtY(el.offsetTop + el.offsetHeight / 2);
    },
    [applyProximityAtY]
  );

  const handleItemBlur = useCallback(() => {
    hoveredIndexRef.current = null;
    targetsRef.current = targetsRef.current.map(() => 0);
    startLoop();
  }, [startLoop]);

  const handleClick = useCallback(
    (index: number, item: LineSidebarItem) => {
      if (controlledActiveIndex === undefined) {
        setInternalActiveIndex(index);
      }
      item.onClick?.();
      onItemClick?.(index, item.label);
    },
    [controlledActiveIndex, onItemClick]
  );

  useEffect(() => {
    startLoop();
  }, [activeIndex, startLoop]);

  useEffect(
    () => () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    },
    []
  );

  const rootStyle = {
    '--accent-color': accentColor,
    '--accent-glow': accentGlow,
    '--text-color': textColor,
    '--marker-color': markerColor,
    '--marker-length': `${markerLength}px`,
    '--marker-gap': `${markerGap}px`,
    '--tick-scale': tickScale,
    '--max-shift': `${maxShift}px`,
    '--item-gap': `${itemGap}px`,
    '--font-size': `${fontSize}rem`,
    '--smoothing': `${smoothing}ms`
  } as React.CSSProperties;

  const modifierClasses = `line-sidebar${showMarker ? ' line-sidebar--markers' : ''}${
    scaleTick ? ' line-sidebar--scale-tick' : ''
  }${className ? ` ${className}` : ''}`;

  const listNode = (
    <ul
      ref={listRef}
      style={asListOnly ? rootStyle : undefined}
      className={asListOnly ? `${modifierClasses} line-sidebar__list` : 'line-sidebar__list'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {normalizedItems.map((item, index) => {
        const innerContent = (
          <span className="line-sidebar__label">
            {showIndex && <span className="line-sidebar__index">{String(index + 1).padStart(2, '0')}</span>}
            <span className="line-sidebar__text">{item.label}</span>
          </span>
        );

        return (
          <li
            key={`${item.label}-${index}`}
            ref={el => {
              itemRefs.current[index] = el;
            }}
            className="line-sidebar__item"
            aria-current={activeIndex === index ? 'true' : undefined}
            onPointerEnter={() => {
              hoveredIndexRef.current = index;
              startLoop();
            }}
            onPointerLeave={() => {
              if (hoveredIndexRef.current === index) {
                hoveredIndexRef.current = null;
                startLoop();
              }
            }}
          >
            {showMarker && <span className="line-sidebar__marker" aria-hidden="true" />}
            {item.to ? (
              <Link
                to={item.to}
                className="line-sidebar__control"
                onClick={() => handleClick(index, item)}
                onFocus={() => handleItemFocus(index)}
                onBlur={handleItemBlur}
              >
                {innerContent}
              </Link>
            ) : item.href ? (
              <a
                href={item.href}
                className="line-sidebar__control"
                onClick={() => handleClick(index, item)}
                onFocus={() => handleItemFocus(index)}
                onBlur={handleItemBlur}
              >
                {innerContent}
              </a>
            ) : (
              <button
                type="button"
                className="line-sidebar__control"
                onClick={() => handleClick(index, item)}
                onFocus={() => handleItemFocus(index)}
                onBlur={handleItemBlur}
              >
                {innerContent}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );

  if (asListOnly) {
    return listNode;
  }

  return (
    <nav className={modifierClasses} style={rootStyle}>
      {listNode}
    </nav>
  );
};

export default LineSidebar;
