import { folderThemes as defaultThemes } from './themes';

// Folder color themes
export const colorThemes = {
  default: { primary: '#3498db', secondary: '#e8f4fd', border: '#d4e9f7', shadow: 'rgba(52, 152, 219, 0.2)' },
  mint: { primary: '#1abc9c', secondary: '#e4f7f3', border: '#c9f0e7', shadow: 'rgba(26, 188, 156, 0.2)' },
  sunflower: { primary: '#f1c40f', secondary: '#fef9e3', border: '#fcf2c7', shadow: 'rgba(241, 196, 15, 0.2)' },
  cherry: { primary: '#e74c3c', secondary: '#fbeeed', border: '#f8dcd9', shadow: 'rgba(231, 76, 60, 0.2)' },
  amethyst: { primary: '#9b59b6', secondary: '#f4eff7', border: '#e9d8f0', shadow: 'rgba(155, 89, 182, 0.2)' },
  ocean: { primary: '#34495e', secondary: '#ebedef', border: '#d5d9dc', shadow: 'rgba(52, 73, 94, 0.2)' },
};

// Get theme for a folder, with fallback to default
export const getFolderTheme = (folder) => {
  if (!folder || !folder.theme || !colorThemes[folder.theme]) {
    return colorThemes.default;
  }
  return colorThemes[folder.theme];
};

// This function can be used to assign a theme to a new folder
export const generateRandomTheme = (folderName) => {
  const themes = Object.values(colorThemes);
  // Simple hash to get a consistent color for a given name
  const hash = folderName.split('').reduce((acc, char) => char.charCodeAt(0) + ((acc << 5) - acc), 0);
  const index = Math.abs(hash % themes.length);
  // Return the theme name (key)
  return Object.keys(colorThemes)[index];
};
