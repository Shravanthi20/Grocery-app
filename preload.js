const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // App information
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  
  // Window controls
  minimizeWindow: () => ipcRenderer.invoke('minimize-window'),
  maximizeWindow: () => ipcRenderer.invoke('maximize-window'),
  closeWindow: () => ipcRenderer.invoke('close-window'),
  
  // Navigation
  goBack: () => ipcRenderer.invoke('go-back'),
  goForward: () => ipcRenderer.invoke('go-forward'),
  
  // Shopping cart functionality
  addToCart: (item) => ipcRenderer.invoke('add-to-cart', item),
  removeFromCart: (itemId) => ipcRenderer.invoke('remove-from-cart', itemId),
  getCart: () => ipcRenderer.invoke('get-cart'),
  clearCart: () => ipcRenderer.invoke('clear-cart'),
  
  // Local storage for user preferences
  setUserPreference: (key, value) => ipcRenderer.invoke('set-user-preference', key, value),
  getUserPreference: (key) => ipcRenderer.invoke('get-user-preference', key),
  
  // File operations (if needed for receipts, etc.)
  saveFile: (data, filename) => ipcRenderer.invoke('save-file', data, filename),
  
  // Platform detection
  getPlatform: () => process.platform
});

// Prevent dropping files on the window
document.addEventListener('DOMContentLoaded', () => {
  document.body.addEventListener('dragover', (e) => e.preventDefault());
  document.body.addEventListener('drop', (e) => e.preventDefault());
});
