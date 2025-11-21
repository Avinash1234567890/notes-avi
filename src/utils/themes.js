// Folder color themes
export const folderThemes = {
  'Getting Started': {
    primary: '#3498db',
    secondary: '#e8f4fd',
    accent: '#2980b9',
    border: '#d4e9f7',
    gradient: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
    shadow: 'rgba(52, 152, 219, 0.2)'
  },
  'Examples': {
    primary: '#e74c3c',
    secondary: '#fdeaea',
    accent: '#c0392b',
    border: '#f5c6cb',
    gradient: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
    shadow: 'rgba(231, 76, 60, 0.2)'
  },
  'Work': {
    primary: '#9b59b6',
    secondary: '#f3e5f5',
    accent: '#8e44ad',
    border: '#d1c4e9',
    gradient: 'linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%)',
    shadow: 'rgba(155, 89, 182, 0.2)'
  },
  'Personal': {
    primary: '#f39c12',
    secondary: '#fef9e7',
    accent: '#e67e22',
    border: '#f6e05e',
    gradient: 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)',
    shadow: 'rgba(243, 156, 18, 0.2)'
  },
  'Projects': {
    primary: '#1abc9c',
    secondary: '#e8f8f5',
    accent: '#16a085',
    border: '#a7f3d0',
    gradient: 'linear-gradient(135deg, #1abc9c 0%, #16a085 100%)',
    shadow: 'rgba(26, 188, 156, 0.2)'
  },
  'Ideas': {
    primary: '#2ecc71',
    secondary: '#eafaf1',
    accent: '#27ae60',
    border: '#c3e6cb',
    gradient: 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)',
    shadow: 'rgba(46, 204, 113, 0.2)'
  },
  'Research': {
    primary: '#34495e',
    secondary: '#ecf0f1',
    accent: '#2c3e50',
    border: '#bdc3c7',
    gradient: 'linear-gradient(135deg, #34495e 0%, #2c3e50 100%)',
    shadow: 'rgba(52, 73, 94, 0.2)'
  }
};

// Get theme for a folder, with fallback to default
export const getFolderTheme = (folderName) => {
  return folderThemes[folderName] || folderThemes['Getting Started'];
};

// Generate a new theme for a newly created folder
export const generateThemeForFolder = (folderName) => {
  // Simple hash function to generate consistent colors for new folders
  let hash = 0;
  for (let i = 0; i < folderName.length; i++) {
    const char = folderName.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  // Predefined color palette
  const colors = [
    { primary: '#e91e63', accent: '#c2185b' }, // Pink
    { primary: '#673ab7', accent: '#512da8' }, // Deep Purple
    { primary: '#3f51b5', accent: '#303f9f' }, // Indigo
    { primary: '#009688', accent: '#00796b' }, // Teal
    { primary: '#ff9800', accent: '#f57c00' }, // Orange
    { primary: '#795548', accent: '#5d4037' }, // Brown
    { primary: '#607d8b', accent: '#455a64' }  // Blue Grey
  ];
  
  const colorIndex = Math.abs(hash) % colors.length;
  const selectedColor = colors[colorIndex];
  
  return {
    primary: selectedColor.primary,
    secondary: `${selectedColor.primary}20`, // 20% opacity
    accent: selectedColor.accent,
    border: `${selectedColor.primary}40`, // 40% opacity
    gradient: `linear-gradient(135deg, ${selectedColor.primary} 0%, ${selectedColor.accent} 100%)`,
    shadow: `${selectedColor.primary}33` // 33% opacity
  };
};
