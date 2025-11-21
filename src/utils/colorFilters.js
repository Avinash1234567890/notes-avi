// Utility function to convert hex color to CSS filter
// This approximates the color using CSS filters
export const hexToFilter = (hex) => {
  // Remove the # if present
  hex = hex.replace('#', '');
  
  // Convert hex to RGB
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Convert RGB to HSL for better filter generation
  const rNorm = r / 255;
  const gNorm = g / 255;
  const bNorm = b / 255;
  
  const max = Math.max(rNorm, gNorm, bNorm);
  const min = Math.min(rNorm, gNorm, bNorm);
  const diff = max - min;
  
  let h, s, l;
  
  // Lightness
  l = (max + min) / 2;
  
  if (diff === 0) {
    h = s = 0;
  } else {
    s = l > 0.5 ? diff / (2 - max - min) : diff / (max + min);
    
    switch (max) {
      case rNorm:
        h = (gNorm - bNorm) / diff + (gNorm < bNorm ? 6 : 0);
        break;
      case gNorm:
        h = (bNorm - rNorm) / diff + 2;
        break;
      case bNorm:
        h = (rNorm - gNorm) / diff + 4;
        break;
    }
    h /= 6;
  }
  
  // Convert to degrees and percentages
  h = Math.round(h * 360);
  s = Math.round(s * 100);
  l = Math.round(l * 100);
  
  // Generate filter approximation
  const brightness = Math.max(0.1, Math.min(2, l / 50));
  const saturate = Math.max(0, Math.min(3, s / 50));
  const hueRotate = h;
  
  return `brightness(0) saturate(100%) invert(${l > 50 ? 0 : 100}%) sepia(${s}%) saturate(${Math.round(saturate * 100)}%) hue-rotate(${hueRotate}deg) brightness(${Math.round(brightness * 100)}%) contrast(100%)`;
};

// Predefined filters for common theme colors (more accurate)
export const colorFilters = {
  '#3498db': 'brightness(0) saturate(100%) invert(58%) sepia(96%) saturate(1237%) hue-rotate(185deg) brightness(91%) contrast(87%)', // Blue
  '#e74c3c': 'brightness(0) saturate(100%) invert(27%) sepia(91%) saturate(2870%) hue-rotate(346deg) brightness(101%) contrast(94%)', // Red
  '#9b59b6': 'brightness(0) saturate(100%) invert(48%) sepia(79%) saturate(2476%) hue-rotate(286deg) brightness(97%) contrast(98%)', // Purple
  '#f39c12': 'brightness(0) saturate(100%) invert(64%) sepia(88%) saturate(1321%) hue-rotate(13deg) brightness(101%) contrast(96%)', // Orange
  '#1abc9c': 'brightness(0) saturate(100%) invert(74%) sepia(23%) saturate(1529%) hue-rotate(130deg) brightness(96%) contrast(87%)', // Teal
  '#2ecc71': 'brightness(0) saturate(100%) invert(73%) sepia(38%) saturate(1734%) hue-rotate(94deg) brightness(89%) contrast(89%)', // Green
  '#34495e': 'brightness(0) saturate(100%) invert(30%) sepia(17%) saturate(1051%) hue-rotate(174deg) brightness(95%) contrast(86%)', // Dark grey
  '#e91e63': 'brightness(0) saturate(100%) invert(25%) sepia(93%) saturate(4378%) hue-rotate(325deg) brightness(98%) contrast(88%)', // Pink
  '#673ab7': 'brightness(0) saturate(100%) invert(29%) sepia(84%) saturate(3618%) hue-rotate(259deg) brightness(87%) contrast(94%)', // Deep Purple
  '#3f51b5': 'brightness(0) saturate(100%) invert(32%) sepia(65%) saturate(1751%) hue-rotate(221deg) brightness(93%) contrast(91%)', // Indigo
  '#009688': 'brightness(0) saturate(100%) invert(56%) sepia(56%) saturate(4195%) hue-rotate(157deg) brightness(97%) contrast(101%)', // Teal variant
  '#ff9800': 'brightness(0) saturate(100%) invert(60%) sepia(100%) saturate(1376%) hue-rotate(12deg) brightness(101%) contrast(101%)', // Orange variant
  '#795548': 'brightness(0) saturate(100%) invert(39%) sepia(15%) saturate(1023%) hue-rotate(15deg) brightness(94%) contrast(87%)', // Brown
  '#607d8b': 'brightness(0) saturate(100%) invert(51%) sepia(12%) saturate(1071%) hue-rotate(169deg) brightness(94%) contrast(87%)' // Blue Grey
};

export const getColorFilter = (hexColor) => {
  return colorFilters[hexColor] || hexToFilter(hexColor);
};
