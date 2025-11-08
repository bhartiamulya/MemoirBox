import localforage from 'localforage';
import CryptoJS from 'crypto-js';

const store = localforage.createInstance({
  name: 'MemoirBox',
  storeName: 'scrapbook_data'
});

const STORAGE_KEYS = {
  PIN_HASH: 'pin_hash',
  PAGES: 'pages',
  SETTINGS: 'settings'
};

export const setPIN = async (pin) => {
  const hash = CryptoJS.SHA256(pin).toString();
  await store.setItem(STORAGE_KEYS.PIN_HASH, hash);
  return true;
};

export const verifyPIN = async (pin) => {
  const storedHash = await store.getItem(STORAGE_KEYS.PIN_HASH);
  if (!storedHash) return false;
  const hash = CryptoJS.SHA256(pin).toString();
  return hash === storedHash;
};

export const hasPIN = async () => {
  const hash = await store.getItem(STORAGE_KEYS.PIN_HASH);
  return !!hash;
};

export const savePages = async (pages) => {
  await store.setItem(STORAGE_KEYS.PAGES, pages);
};

export const loadPages = async () => {
  const pages = await store.getItem(STORAGE_KEYS.PAGES);
  return pages || getDefaultPages();
};

export const savePage = async (pageIndex, pageData) => {
  const pages = await loadPages();
  pages[pageIndex] = { ...pages[pageIndex], ...pageData };
  await savePages(pages);
};

export const saveSettings = async (settings) => {
  await store.setItem(STORAGE_KEYS.SETTINGS, settings);
};

export const loadSettings = async () => {
  const settings = await store.getItem(STORAGE_KEYS.SETTINGS);
  return settings || {
    soundEnabled: true,
    autoPlayMusic: true,
    theme: 'warm'
  };
};

export const saveMedia = async (key, file) => {
  const reader = new FileReader();
  return new Promise((resolve, reject) => {
    reader.onload = async (e) => {
      await store.setItem(key, e.target.result);
      resolve(e.target.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const loadMedia = async (key) => {
  return await store.getItem(key);
};

export const exportScrapbook = async () => {
  const pages = await loadPages();
  const settings = await loadSettings();
  
  return {
    pages,
    settings,
    exportDate: new Date().toISOString(),
    version: '1.0.0'
  };
};

export const importScrapbook = async (data) => {
  if (data.pages) await savePages(data.pages);
  if (data.settings) await saveSettings(data.settings);
};

const getDefaultPages = () => {
  return [
    {
      id: 'cover',
      type: 'cover',
      title: 'My MemoirBox',
      subtitle: 'A Collection of Memories',
      background: '#F5E6D3',
      items: []
    },
    {
      id: 'page-1',
      type: 'regular',
      background: '#FFF8E7',
      items: [],
      music: null
    },
    {
      id: 'page-2',
      type: 'regular',
      background: '#F5E6D3',
      items: [],
      music: null
    },
    {
      id: 'page-3',
      type: 'regular',
      background: '#FFF8E7',
      items: [],
      music: null
    },
    {
      id: 'page-4',
      type: 'regular',
      background: '#F5E6D3',
      items: [],
      music: null
    },
    {
      id: 'page-5',
      type: 'regular',
      background: '#FFF8E7',
      items: [],
      music: null
    }
  ];
};

export const clearAllData = async () => {
  await store.clear();
};
