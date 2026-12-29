import { clamp } from '@/lib/utils';
import type { LiquidDragItem, LiquidDragProps } from './liquid-drag';
import { fragment, vertex } from './shaders';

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
    | 'imageDim'
    | 'titleY'
    | 'raisedTitleY'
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

export function createRenderer(canvas: HTMLCanvasElement, items: LiquidDragItem[], refresh: () => void) {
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
    'effects',
    'look'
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
      gl.uniform3f(uniforms.look, options.imageDim, options.titleY, options.raisedTitleY);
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
