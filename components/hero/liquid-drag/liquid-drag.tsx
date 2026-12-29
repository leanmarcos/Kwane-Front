'use client';

// Adapted from React Bits — Liquid Drag (https://reactbits.dev/components/liquid-drag)
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { clamp } from '@/lib/utils';
import { createRenderer } from './renderer';

export type LiquidDragItem = {
  title: string;
  image: string;
  background?: string;
  color?: string;
  imageScale?: number;
  titleScale?: number;
  alt?: string;
};

export type LiquidDragApi = {
  goTo: (index: number) => void;
};

export type LiquidDragProps = {
  items: LiquidDragItem[];
  initialIndex?: number;
  draggable?: boolean;
  rotateImages?: boolean;
  keyboard?: boolean;
  showArrows?: boolean;
  loop?: boolean;
  duration?: number;
  dragSensitivity?: number;
  distortion?: number;
  dispersion?: number;
  shine?: number;
  titleSize?: number;
  imageSize?: number;
  imageDim?: number;
  titleY?: number;
  raisedTitleY?: number;
  fontFamily?: string;
  fontWeight?: number;
  maxDpr?: number;
  onIndexChange?: (index: number) => void;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  apiRef?: RefObject<LiquidDragApi | null>;
};

export default function LiquidDrag({
  items,
  initialIndex = 0,
  draggable = true,
  rotateImages = false,
  keyboard = true,
  showArrows = true,
  loop = true,
  duration = 0.85,
  dragSensitivity = 1,
  distortion = 1,
  dispersion = 1,
  shine = 1,
  titleSize = 1,
  imageSize = 1,
  imageDim = 0.4,
  titleY = 0.5,
  raisedTitleY = 0.36,
  fontFamily = 'Helvetica Neue, Arial, sans-serif',
  fontWeight = 500,
  maxDpr = 2,
  onIndexChange,
  className = '',
  style,
  ariaLabel = 'Vanta hero carousel',
  apiRef
}: LiquidDragProps) {
  const root = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);
  const controls = useRef<{ go: (step: number) => void; goTo: (index: number) => void; refresh: () => void } | null>(
    null
  );
  const options = {
    draggable,
    rotateImages,
    loop,
    duration,
    dragSensitivity,
    distortion,
    dispersion,
    shine,
    titleSize,
    imageSize,
    imageDim,
    titleY,
    raisedTitleY,
    fontFamily,
    fontWeight,
    maxDpr,
    onIndexChange
  };
  const latest = useRef(options);
  const count = items.length;
  const start = clamp(Math.round(initialIndex), 0, Math.max(0, count - 1));
  const [index, setIndex] = useState(start);
  const [fallback, setFallback] = useState(true);
  const playlist = JSON.stringify(items);

  useEffect(() => {
    latest.current = options;
  });

  useEffect(() => {
    controls.current?.refresh();
  }, [loop, titleSize, imageSize, imageDim, titleY, raisedTitleY, rotateImages, distortion, dispersion, shine, fontFamily, fontWeight, maxDpr]);

  useEffect(() => {
    if (!count) return;
    const host = root.current!;
    const canvas = surface.current!;
    const slides: LiquidDragItem[] = JSON.parse(playlist);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const at = (n: number) => (latest.current.loop ? ((n % count) + count) % count : clamp(n, 0, count - 1));
    let frame = 0;
    let last = 0;
    let selected = start;
    let position = start;
    let target = start;
    let velocity = 0;
    let pointerY = 0.5;
    let drag: { id: number; x: number; origin: number; bounds: DOMRect; time: number; speed: number } | null = null;
    let tween: { from: number; to: number; start: number; length: number; momentum: number | null } | null = null;

    function refresh() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    let renderer = createRenderer(canvas, slides, refresh);
    setIndex(start);

    function tick(now: number) {
      frame = 0;
      const dt = clamp((now - last) / 1000, 0.001, 0.05);
      last = now;
      const opts = latest.current;
      const before = position;
      if (drag && renderer && !motion.matches) {
        const offset = position - target;
        const decay = Math.exp(-20 * dt);
        const travel = (velocity + 20 * offset) * dt;
        position = target + (offset + travel) * decay;
        velocity = (velocity - 20 * travel) * decay;
        if (Math.abs(target - position) < 0.0001 && Math.abs(velocity) < 0.001) {
          position = target;
          velocity = 0;
        }
      } else if (tween) {
        const t =
          !renderer || motion.matches || tween.length <= 0 ? 1 : clamp((now - tween.start) / tween.length, 0, 1);
        let ease = t * t * (3 - 2 * t);
        if (tween.momentum !== null) {
          const slope = 1 - tween.momentum;
          ease = (1 - (1 + 7 * t * slope) * Math.exp(-7 * t)) / (1 - (1 + 7 * slope) * Math.exp(-7));
        }
        position = tween.from + (tween.to - tween.from) * ease;
        velocity += ((position - before) / dt - velocity) * (1 - Math.exp(-dt / 0.035));
        if (t === 1) {
          selected = position = target = at(tween.to);
          tween = null;
          velocity = 0;
        }
      }

      const width = host.clientWidth,
        height = host.clientHeight;
      if (width && height && renderer) {
        const dpr = Math.min(
          window.devicePixelRatio || 1,
          Math.max(0.5, opts.maxDpr),
          Math.sqrt(2400000 / (width * height))
        );
        const w = Math.round(width * dpr),
          h = Math.round(height * dpr);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        const ready = renderer.draw(position, velocity, pointerY, opts, at);
        if (!tween && !drag) setFallback(!ready);
      } else if (!renderer) setFallback(true);

      if (tween || (drag && renderer && !motion.matches && (position !== target || Math.abs(velocity) > 0.001)))
        refresh();
    }

    function animate(to: number, release: boolean) {
      const opts = latest.current;
      const lead = target - position;
      target = opts.loop ? to : at(to);
      const next = at(target);
      const distance = Math.min(1, Math.abs(target - position));
      const length = Math.max(0, opts.duration) * (release ? 800 : 1000 * Math.sqrt(distance));
      tween = {
        from: position,
        to: target,
        start: performance.now(),
        length: position === target ? 0 : length,
        momentum: release && distance > 0 ? clamp((1.38 * lead) / (target - position), 0, 1) : null
      };
      if (next !== selected) {
        selected = next;
        setIndex(next);
        opts.onIndexChange?.(next);
      }
      refresh();
    }

    function go(step: number) {
      if (count < 2 || drag) return;
      pointerY = 0.5;
      const next = (tween?.to ?? selected) + step;
      if (Math.abs(next - position) > 2 || (!latest.current.loop && at(next) !== next)) return;
      animate(next, false);
    }

    function goTo(index: number) {
      if (count < 2 || drag) return;
      const targetIndex = clamp(Math.round(index), 0, count - 1);
      const current = tween?.to ?? selected;
      let next = targetIndex;
      if (latest.current.loop) {
        let delta = (((targetIndex - at(current)) % count) + count) % count;
        if (delta > count / 2) delta -= count;
        next = current + delta;
      }
      if (Math.abs(next - position) > count) return;
      pointerY = 0.5;
      animate(next, false);
    }

    function down(e: PointerEvent) {
      if (
        !e.isPrimary ||
        e.button !== 0 ||
        !latest.current.draggable ||
        count < 2 ||
        (e.target as Element).closest('button, a, [data-no-drag]')
      )
        return;
      const bounds = host.getBoundingClientRect();
      host.setPointerCapture(e.pointerId);
      host.style.cursor = 'grabbing';
      host.focus({ preventScroll: true });
      drag = { id: e.pointerId, x: e.clientX, origin: position, time: e.timeStamp, speed: 0, bounds };
      tween = null;
      velocity = 0;
      target = position;
      pointerY = clamp((e.clientY - bounds.top) / bounds.height, 0, 1);
    }

    function move(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId) return;
      const { bounds, origin, x } = drag;
      const delta = ((x - e.clientX) * latest.current.dragSensitivity) / bounds.width;
      const value = clamp(origin + delta, Math.ceil(origin) - 1, Math.floor(origin) + 1);
      const next = latest.current.loop ? value : at(value);
      const speed = ((next - target) * 1000) / Math.max(8, e.timeStamp - drag.time);
      drag.speed = 0.4 * drag.speed + 0.6 * speed;
      drag.time = e.timeStamp;
      pointerY = clamp((e.clientY - bounds.top) / bounds.height, 0, 1);
      target = next;
      refresh();
    }

    function up(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId) return;
      const { origin, speed, time } = drag;
      const delta = target - origin;
      const flick = e.timeStamp - time < 100 && Math.abs(speed) > 0.55 && Math.abs(delta) > 0.025;
      const advance = e.type === 'pointerup' && (Math.abs(delta) > 0.15 || flick);
      const to = advance ? (delta > 0 ? Math.floor(origin) + 1 : Math.ceil(origin) - 1) : Math.round(origin);
      drag = null;
      host.style.cursor = latest.current.draggable ? 'grab' : '';
      animate(to, true);
    }

    function lost(event: Event) {
      event.preventDefault();
      renderer?.dispose();
      renderer = null;
      setFallback(true);
    }

    function restored() {
      renderer = createRenderer(canvas, slides, refresh);
      refresh();
    }

    function fontsReady() {
      renderer?.resetFont();
      refresh();
    }

    const api = { goTo };
    if (apiRef) apiRef.current = api;
    controls.current = { go, goTo, refresh };
    const observer = new ResizeObserver(refresh);
    observer.observe(host);
    document.fonts?.addEventListener('loadingdone', fontsReady);
    host.addEventListener('pointerdown', down);
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerup', up);
    host.addEventListener('pointercancel', up);
    host.addEventListener('lostpointercapture', up);
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    refresh();
    return () => {
      controls.current = null;
      if (apiRef?.current === api) apiRef.current = null;
      if (drag) host.style.cursor = latest.current.draggable ? 'grab' : '';
      observer.disconnect();
      document.fonts?.removeEventListener('loadingdone', fontsReady);
      host.removeEventListener('pointerdown', down);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerup', up);
      host.removeEventListener('pointercancel', up);
      host.removeEventListener('lostpointercapture', up);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
      cancelAnimationFrame(frame);
      renderer?.dispose();
    };
  }, [playlist, count, start]);

  if (!count) return null;
  const item = items[index] ?? items[start];
  const canDrag = draggable && count > 1;

  return (
    <div
      ref={root}
      className={`liquid-drag relative h-full w-full select-none overflow-hidden outline-none [container-type:size] focus-visible:outline-2 focus-visible:outline-duck focus-visible:-outline-offset-4 ${className}`}
      role="region"
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      tabIndex={keyboard && count > 1 ? 0 : undefined}
      onKeyDown={e => {
        if (!keyboard || count < 2 || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          controls.current?.go(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      style={{
        touchAction: canDrag ? 'pan-y pinch-zoom' : 'auto',
        cursor: canDrag ? 'grab' : undefined,
        background: item.background || '#08090A',
        ...style
      }}
    >
      <canvas
        ref={surface}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ visibility: fallback ? 'hidden' : 'visible' }}
      />
      {fallback && (
        <div
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <img
            className="absolute inset-0 h-full w-full object-cover"
            style={{ filter: `brightness(${1 - imageDim})` }}
            alt=""
            src={item.image}
            draggable={false}
          />
          <span
            className="absolute inset-x-0 -translate-y-1/2 whitespace-pre-line text-balance px-5 text-center leading-[0.9] tracking-[-0.02em]"
            style={{
              top: (item.titleScale ?? 1) < 0.99 ? `${raisedTitleY * 100}%` : `${titleY * 100}%`,
              fontFamily,
              fontWeight,
              color: item.color || '#FAFAFA',
              fontSize: `min(${titleSize * 6.3}cqw, ${titleSize * 26}cqh)`
            }}
          >
            {item.title}
          </span>
        </div>
      )}
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {index + 1} of {count}. {item.title} {item.alt}
      </span>
      {showArrows &&
        count > 1 &&
        ([-1, 1] as const).map(step => (
          <button
            key={step}
            type="button"
            className={`absolute top-[55%] z-20 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-duck/25 bg-ink/80 p-0 text-paper backdrop-blur-md transition-all duration-200 before:absolute before:-inset-1 enabled:hover:scale-105 enabled:hover:border-duck enabled:hover:bg-duck enabled:hover:text-ink enabled:active:scale-95 disabled:cursor-default disabled:opacity-30 lg:size-12 ${step < 0 ? 'left-4 lg:left-7' : 'right-4 lg:right-7'}`}
            aria-label={step < 0 ? 'Previous slide' : 'Next slide'}
            disabled={!loop && (index + step < 0 || index + step >= count)}
            onClick={() => controls.current?.go(step)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{ transform: step < 0 ? 'rotate(180deg)' : undefined }}
            >
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </button>
        ))}
    </div>
  );
}
