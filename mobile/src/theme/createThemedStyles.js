// Apply a dark botanical palette to shared React Native style objects.
const DARK_SURFACE = '#211B22';
const DARK_SURFACE_SOFT = '#302630';
const DARK_TEXT = '#F2EAF0';
const DARK_MUTED = '#C0AEBB';
const DARK_BORDER = '#51434D';

function luminance(hex) {
  const value = hex.replace('#', '').slice(0, 6);
  if (value.length !== 6) return 1;
  const channels = [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16) / 255);
  const linear = channels.map((channel) => channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function luminanceFromRgba(value) {
  const parts = value.match(/[\d.]+/g);
  if (!parts || parts.length < 3) return 1;
  return (Number(parts[0]) + Number(parts[1]) + Number(parts[2])) / (3 * 255);
}

function themedColor(value, property) {
  if (typeof value !== 'string') return value;
  if (property === 'backgroundColor' && value.startsWith('rgba(') && luminanceFromRgba(value) > 0.7) return DARK_SURFACE_SOFT;
  if (!value.startsWith('#') || value.length < 7) return value;
  const lightness = luminance(value);
  if (property === 'backgroundColor' && lightness > 0.72) return DARK_SURFACE;
  if (property === 'backgroundColor' && lightness > 0.42) return DARK_SURFACE_SOFT;
  if (property.toLowerCase().includes('border') && property.toLowerCase().includes('color') && lightness > 0.35) return DARK_BORDER;
  if (property === 'color' && lightness > 0.18) return DARK_TEXT;
  if (property === 'color' && lightness > 0.03) return DARK_MUTED;
  return value;
}

export function createThemedStyles(styles, enabled) {
  if (!enabled) return styles;
  const result = {};
  Object.entries(styles).forEach(([name, style]) => {
    if (!style || typeof style !== 'object' || Array.isArray(style)) {
      result[name] = style;
      return;
    }
    const themed = {};
    Object.entries(style).forEach(([property, value]) => {
      themed[property] = (property === 'backgroundColor' || property === 'color' || property.toLowerCase().includes('border') && property.toLowerCase().includes('color'))
        ? themedColor(value, property)
        : value;
    });
    result[name] = themed;
  });
  return result;
}

// Theme a colour used in a screen's inline style prop.
export function themeInlineColor(value, property, enabled) {
  return enabled ? themedColor(value, property) : value;
}
