'use client';

// Adapted from React Bits — Liquid Drag (https://reactbits.dev/components/liquid-drag)
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';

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
  items?: LiquidDragItem[];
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
  fontFamily?: string;
  fontWeight?: number;
  maxDpr?: number;
  onIndexChange?: (index: number) => void;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  apiRef?: RefObject<LiquidDragApi | null>;
};

const DEFAULT_ITEMS = [
  {
    title: 'iMac G3™',
    image: 'https://reactbits.dev/assets/demo/liquid-drag/imac-g3.webp',
    background: '#b7dfe7',
    color: '#0d2630',
    imageScale: 1.22
  },
  {
    title: 'iBook G3™',
    image: 'https://reactbits.dev/assets/demo/liquid-drag/ibook.webp',
    background: '#f4d0b1',
    color: '#301c15',
    imageScale: 1.16
  },
  {
    title: 'iPod™',
    image: 'https://reactbits.dev/assets/demo/liquid-drag/ipod.webp',
    background: '#c7cfee',
    color: '#171a2a',
    imageScale: 1.16
  },
  {
    title: 'Macintosh™',
    image: 'https://reactbits.dev/assets/demo/liquid-drag/macintosh.webp',
    background: '#e8decc',
    color: '#2a231c',
    imageScale: 1.2
  }
];

const vertex = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
uniform sampler2D titleA, titleB, imageA, imageB;
uniform vec3 bgA, bgB;
uniform vec2 sizes;
uniform bool rotateImages;
uniform vec4 layoutA, layoutB;
uniform vec3 effects;
uniform float aspect, progress, velocity, pointerY;

float bell(float x) { return exp(-x * x); }

vec3 layer(sampler2D tex, vec2 p, float split, vec3 base) {
  vec2 dx = dFdx(p), dy = dFdy(p);
  vec4 c = textureGrad(tex, p, dx, dy);
  if (split < 0.00005) return c.rgb + base * (1.0 - c.a);
  vec4 r = textureGrad(tex, p - vec2(split, 0.0), dx, dy);
  vec4 b = textureGrad(tex, p + vec2(split, 0.0), dx, dy);
  return vec3(r.r, c.g, b.b) + base * (1.0 - vec3(r.a, c.a, b.a));
}

vec3 slide(vec2 p, float offset, vec3 bg, sampler2D title, sampler2D product, vec4 metrics, float split) {
  float scale = min(1.0, aspect / 1.9);

  // Equivale a background-size: cover; background-position: center
  float ratio = aspect / metrics.z;
  vec2 cover = ratio > 1.0 ? vec2(1.0, 1.0 / ratio) : vec2(ratio, 1.0);
  vec2 i = (p - 0.5) * cover + 0.5;
  vec3 color = layer(product, i, split * cover.x, bg);
  color *= 1.0 - 0.4 * textureLod(product, i, 0.0).a; // oscurece la foto

  float titleScale = metrics.w;
  float titleY = titleScale < 0.99 ? 0.36 : 0.5; // el slide final deja sitio al botón
  vec2 t = (p - vec2(0.5 - offset * 0.2422, titleY + 0.084 * abs(offset))) * vec2(aspect, 1.0);
  t.y += 0.07 * offset * t.x;
  // sizes.y = título más ancho: todos usan el tamaño con el que ese cabe en pantalla
  float fontSize = min(0.26 * scale, 0.82 * aspect / sizes.y) * sizes.x;
  float textWidth = fontSize * metrics.x;
  vec2 q = t / max(0.001, textWidth) * vec2(1.0, metrics.y) + 0.5;
  return layer(title, q, split / max(0.001, textWidth), color);
}

void main() {
  float amount = smoothstep(0.0, 0.18, min(progress, 1.0 - progress));
  float speed = clamp(velocity, -3.0, 3.0);
  float y = uv.y - pointerY;
  float bow = bell(y * 3.45);
  float curl = cos(uv.y * 6.28 - 0.45) * 0.017;
  float edge = 1.125 - 1.25 * progress + amount * (curl + 0.035 * speed - 0.185 * tanh(speed * 0.62) * bow);
  float d = uv.x - edge;
  float w = 1.0 + 0.08 * sin(uv.y * 5.4 - progress * 4.0) - 0.16 * bow;
  float x = d / w;
  float lens = bell(x * (14.0 + 2.0 * bow));
  float band = bell(x * 6.2);
  vec2 p = uv;
  p.x += (x * 1.22 * lens - 0.004 * sin(x * 48.0) * band + 0.012 * speed * band) * amount * effects.x;
  p.y += (y * 0.023 * lens + 0.013 * sin(uv.y * 7.5 + x * 21.0) * band) * amount * effects.x;
  float split = (0.006 * lens + 0.0018 * band) * effects.y * amount;
  float mixEdge = smoothstep(-0.014, 0.014, d);
  vec3 color;
  if (mixEdge < 1.0) color = slide(p, progress, bgA, titleA, imageA, layoutA, split);
  if (mixEdge > 0.0) {
    vec3 other = slide(p, progress - 1.0, bgB, titleB, imageB, layoutB, split);
    color = mixEdge == 1.0 ? other : mix(color, other, mixEdge);
  }
  float ridge = x + 0.023 * cos(uv.y * 6.28) + 0.008 + 0.008 * sin(uv.y * 14.0);
  float glint = smoothstep(-1.25, 1.25, speed);
  float gleam = 0.19 * bell(ridge * 63.0) + 0.095 * bell(ridge * 34.0);
  gleam += mix(0.23, 0.035, glint) * bell((ridge + 0.083) * 90.0);
  gleam += mix(0.052, 0.223, glint) * bell((ridge - 0.134) * 92.0);
  gleam += 0.075 * bell((ridge - 0.207) * 52.0) + 0.061 * bell((ridge + 0.174) * 44.0);
  color += amount * effects.z * (gleam * (1.0 - color * 0.62) + 0.13 * band * (0.53 - color));
  fragColor = vec4(color, 1.0);
}`;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function makeProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment]
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  return program;
}

type Settings = Required<
  Pick<
    LiquidDragProps,
    | 'fontFamily'
    | 'fontWeight'
    | 'titleSize'
    | 'imageSize'
    | 'rotateImages'
    | 'distortion'
    | 'dispersion'
    | 'shine'
    | 'maxDpr'
  >
>;
type Slide = {
  title: WebGLTexture;
  product: WebGLTexture;
  image: HTMLImageElement;
  bg: number[];
  metrics: number[];
  ready: boolean;
};

function createRenderer(canvas: HTMLCanvasElement, items: LiquidDragItem[], refresh: () => void) {
  const context = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false });
  if (!context) return null;
  const gl = context;
  const program = makeProgram(gl);
  if (!program) return null;
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  for (const key of [
    'aspect',
    'progress',
    'velocity',
    'pointerY',
    'bgA',
    'bgB',
    'layoutA',
    'layoutB',
    'sizes',
    'rotateImages',
    'effects'
  ]) {
    uniforms[key] = gl.getUniformLocation(program, key);
  }
  ['titleA', 'imageA', 'titleB', 'imageB'].forEach((name, i) => gl.uniform1i(gl.getUniformLocation(program, name), i));
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  const buffer = document.createElement('canvas');
  const ctx = buffer.getContext('2d')!;
  const swatch = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  swatch.canvas.width = swatch.canvas.height = 1;
  const cache = new Map<number, Slide>();
  let lastFont = '';
  let widestTitle = 1;

  function measureWidestTitle() {
    ctx.font = lastFont;
    ctx.letterSpacing = '-6px';
    const widths = items.flatMap(item => item.title.split('\n').map(line => ctx.measureText(line).width));
    widestTitle = Math.max(730, Math.max(...widths) + 48) / 200;
  }

  function upload(texture: WebGLTexture) {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, buffer);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
  }

  function paintTitle(index: number, entry: Slide) {
    const { title, color, background } = items[index];
    const lines = title.split('\n');
    buffer.width = Math.round(clamp(canvas.width * 1.5, 960, 1536));
    swatch.fillStyle = background || '#08090A';
    swatch.fillRect(0, 0, 1, 1);
    entry.bg = Array.from(swatch.getImageData(0, 0, 1, 1).data.slice(0, 3), v => v / 255);
    ctx.font = lastFont;
    ctx.letterSpacing = '-6px';
    const widths = lines.map(line => ctx.measureText(line).width);
    const maxWidth = Math.max(...widths, 1);
    const fullWidth = Math.max(730, maxWidth + 48);
    const fontSize = 200; // debe coincidir con los 200px de `font` en draw(); para cambiar el tamaño, usa titleSize
    const lineHeight = fontSize * 0.92;
    const blockHeight = lines.length * lineHeight + 48;
    const scale = buffer.width / fullWidth;
    buffer.height = Math.max(2, Math.round(blockHeight * scale));
    // Resizing the 2D buffer resets its state, so restore the type settings before painting.
    ctx.font = lastFont;
    ctx.letterSpacing = '-6px';
    ctx.textBaseline = 'middle';
    ctx.translate(buffer.width / 2, buffer.height / 2);
    ctx.scale(scale, scale);
    ctx.fillStyle = color || '#FAFAFA';
    ctx.textBaseline = 'middle';
    lines.forEach((line, i) => {
      const y = (i - (lines.length - 1) / 2) * lineHeight;
      ctx.fillText(line, -widths[i] / 2, y + fontSize * 0.03);
    });
    entry.metrics = [
      fullWidth / 200,
      buffer.width / buffer.height,
      entry.image.naturalWidth / entry.image.naturalHeight || 1.5,
      items[index].titleScale ?? 1
    ];
    upload(entry.title);
  }

  function load(index: number) {
    const cached = cache.get(index);
    if (cached) return cached;
    const image = new Image();
    const entry: Slide = {
      title: gl.createTexture()!,
      product: gl.createTexture()!,
      image,
      bg: [],
      metrics: [],
      ready: false
    };
    cache.set(index, entry);
    paintTitle(index, entry);
    image.crossOrigin = 'anonymous';
    image.decoding = 'async';
    image.onload = () => {
      const { naturalWidth: w, naturalHeight: h } = image;
      const fit = Math.min(1, 2560 / Math.max(w, h));
      buffer.width = Math.max(1, Math.round(w * fit));
      buffer.height = Math.max(1, Math.round(h * fit));
      ctx.drawImage(image, 0, 0, buffer.width, buffer.height);
      entry.metrics[2] = w / h;
      upload(entry.product);
      entry.ready = true;
      refresh();
    };
    image.src = items[index].image;
    return entry;
  }

  function remove(entry: Slide, index: number) {
    entry.image.onload = null;
    gl.deleteTexture(entry.title);
    gl.deleteTexture(entry.product);
    cache.delete(index);
  }

  function bind(entry: Slide, start: number) {
    gl.activeTexture(gl.TEXTURE0 + start);
    gl.bindTexture(gl.TEXTURE_2D, entry.title);
    gl.activeTexture(gl.TEXTURE0 + start + 1);
    gl.bindTexture(gl.TEXTURE_2D, entry.product);
  }

  return {
    resetFont() {
      lastFont = '';
    },
    draw(position: number, speed: number, y: number, options: Settings, at: (n: number) => number) {
      const { distortion, dispersion, shine, titleSize, fontFamily, fontWeight } = options;
      const font = `${fontWeight} 200px ${fontFamily}`;
      if (lastFont !== font) {
        lastFont = font;
        measureWidestTitle();
        cache.forEach((entry, index) => paintTitle(index, entry));
      }
      const base = Math.floor(position);
      const progress = position - base;
      const current = at(base),
        next = at(base + 1),
        prev = at(base - 1);
      const a = load(current);
      const b = progress ? load(next) : a;
      if (!progress) {
        if (a.ready) {
          load(next);
          load(prev);
        }
        cache.forEach((entry, index) => {
          if (index !== current && index !== next && index !== prev) remove(entry, index);
        });
      }
      if (!a.ready || !b.ready) return false;

      bind(a, 0);
      bind(b, 2);
      gl.uniform3fv(uniforms.bgA, a.bg);
      gl.uniform3fv(uniforms.bgB, b.bg);
      gl.uniform4fv(uniforms.layoutA, a.metrics);
      gl.uniform4fv(uniforms.layoutB, b.metrics);
      gl.uniform2f(uniforms.sizes, titleSize, widestTitle);
      gl.uniform1i(uniforms.rotateImages, options.rotateImages ? 1 : 0);
      gl.uniform3f(uniforms.effects, distortion, dispersion, shine);
      gl.uniform1f(uniforms.aspect, canvas.width / canvas.height);
      gl.uniform1f(uniforms.progress, progress);
      gl.uniform1f(uniforms.velocity, speed);
      gl.uniform1f(uniforms.pointerY, y);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
    dispose() {
      cache.forEach(remove);
      gl.deleteProgram(program);
    }
  };
}

export default function LiquidDrag({
  items = DEFAULT_ITEMS,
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
  }, [loop, titleSize, imageSize, rotateImages, distortion, dispersion, shine, fontFamily, fontWeight, maxDpr]);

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
            className="absolute inset-0 h-full w-full object-cover brightness-[0.6]"
            alt=""
            src={item.image}
            draggable={false}
          />
          <span
            className="absolute inset-x-0 -translate-y-1/2 whitespace-pre-line text-balance px-5 text-center leading-[0.9] tracking-[-0.02em]"
            style={{
              top: (item.titleScale ?? 1) < 0.99 ? '36%' : '50%',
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
