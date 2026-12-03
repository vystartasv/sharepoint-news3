import { IReadonlyTheme } from '@microsoft/sp-component-base';

export interface IResolvedThemeTokens {
  isDark: boolean;
  cssVariables: Record<string, string>;
}

function hexToRgbTuple(color: string | undefined, fallback: string): string {
  if (!color) return fallback;
  const cleaned = color.trim().replace('#', '');
  if (cleaned.length === 3) {
    const r = parseInt(cleaned[0] + cleaned[0], 16);
    const g = parseInt(cleaned[1] + cleaned[1], 16);
    const b = parseInt(cleaned[2] + cleaned[2], 16);
    return Number.isNaN(r) ? fallback : `${r}, ${g}, ${b}`;
  }
  if (cleaned.length >= 6) {
    const r = parseInt(cleaned.slice(0, 2), 16);
    const g = parseInt(cleaned.slice(2, 4), 16);
    const b = parseInt(cleaned.slice(4, 6), 16);
    return Number.isNaN(r) ? fallback : `${r}, ${g}, ${b}`;
  }
  const rgbMatch = color.match(/rgba?\((\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  return rgbMatch ? `${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}` : fallback;
}

function computeRelativeLuminance(rgbTuple: string): number {
  const parts = rgbTuple.split(',').map((n) => parseInt(n.trim(), 10) / 255);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return 1;
  const [r, g, b] = parts.map((v) =>
    v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function resolveThemeTokens(theme?: IReadonlyTheme): IResolvedThemeTokens {
  const palette = theme?.palette;
  const semantic = theme?.semanticColors;

  const bgPrimary = semantic?.bodyBackground || palette?.white || '#ffffff';
  const bgSubtle = semantic?.bodyStandoutBackground || palette?.neutralLighterAlt || '#faf9f8';
  const bgElevated = semantic?.cardStandoutBackground || palette?.white || '#ffffff';
  const bgHover = semantic?.listItemBackgroundHovered || palette?.neutralLighter || '#f3f2f1';
  const bgSelected = semantic?.listItemBackgroundChecked || palette?.themeLighterAlt || '#eff6fc';

  const textPrimary = semantic?.bodyText || palette?.neutralPrimary || '#323130';
  const textSecondary = semantic?.bodySubtext || palette?.neutralSecondary || '#605e5c';
  const textMuted = palette?.neutralTertiary || '#a19f9d';

  const borderSubtle = semantic?.bodyDivider || palette?.neutralLight || '#edebe9';
  const borderStrong = semantic?.inputBorder || palette?.neutralQuaternaryAlt || '#e1dfdd';

  const themePrimary = palette?.themePrimary || '#0078d4';
  const themeDark = palette?.themeDark || '#106ebe';
  const themeDarker = palette?.themeDarker || '#005a9e';
  const themeLighter = palette?.themeLighter || '#deecf9';
  const themeLighterAlt = palette?.themeLighterAlt || '#eff6fc';
  const accentText = palette?.white || '#ffffff';

  const bgRgb = hexToRgbTuple(bgPrimary, '255, 255, 255');
  const primaryRgb = hexToRgbTuple(themePrimary, '0, 120, 212');
  const isDark = Boolean(theme?.isInverted) || computeRelativeLuminance(bgRgb) < 0.22;

  return {
    isDark,
    cssVariables: {
      '--ed-bg-primary': bgPrimary,
      '--ed-bg-subtle': bgSubtle,
      '--ed-bg-elevated': bgElevated,
      '--ed-bg-hover': bgHover,
      '--ed-bg-selected': bgSelected,
      '--ed-bg-rgb': bgRgb,
      '--ed-text-primary': textPrimary,
      '--ed-text-secondary': textSecondary,
      '--ed-text-muted': textMuted,
      '--ed-border-subtle': borderSubtle,
      '--ed-border-strong': borderStrong,
      '--ed-theme-primary': themePrimary,
      '--ed-theme-dark': themeDark,
      '--ed-theme-darker': themeDarker,
      '--ed-theme-lighter': themeLighter,
      '--ed-theme-lighter-alt': themeLighterAlt,
      '--ed-theme-primary-rgb': primaryRgb,
      '--ed-accent-contrast': accentText,
      '--ed-card-shadow': isDark
        ? '0 2px 8px rgba(0, 0, 0, 0.42), 0 0 1px rgba(255, 255, 255, 0.12)'
        : '0 1px 3px rgba(0, 0, 0, 0.06), 0 4px 14px rgba(0, 0, 0, 0.04)',
      '--ed-card-shadow-hover': isDark
        ? '0 8px 24px rgba(0, 0, 0, 0.56), 0 0 1px rgba(255, 255, 255, 0.2)'
        : '0 6px 20px rgba(0, 0, 0, 0.09), 0 2px 6px rgba(0, 0, 0, 0.05)',
    },
  };
}
