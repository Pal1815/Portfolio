export interface ThemePalette {
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
  surface: string;
  text: string;
}

const FALLBACK_PALETTE: ThemePalette = {
  primary: '#f59e0b',
  secondary: '#38bdf8',
  accent: '#fbbf24',
  bg: '#070b14',
  surface: '#0e1525',
  text: '#f8fafc',
};

export function readThemePalette(): ThemePalette {
  if (typeof window === 'undefined') return FALLBACK_PALETTE;
  const styles = getComputedStyle(document.documentElement);
  const pick = (name: string, fallback: string) => {
    const val = styles.getPropertyValue(name).trim();
    return val || fallback;
  };
  return {
    primary: pick('--color-primary', FALLBACK_PALETTE.primary),
    secondary: pick('--color-secondary', FALLBACK_PALETTE.secondary),
    accent: pick('--color-accent', FALLBACK_PALETTE.accent),
    bg: pick('--color-bg', FALLBACK_PALETTE.bg),
    surface: pick('--color-surface', FALLBACK_PALETTE.surface),
    text: pick('--color-text', FALLBACK_PALETTE.text),
  };
}

export function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}
