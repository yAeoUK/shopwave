'use client';

import { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';

export type StoreSettings = {
    storeName: string;
    storeDescription: string;
    storeIconUrl: string;
    googleMapsLink: string;
    contactEmail: string;
    contactPhone: string;
    address: string;
    social: {
        twitter: string;
        facebook: string;
        instagram: string;
        linkedin: string;
    }
}

interface SettingsContextType {
  settings: StoreSettings;
  updateSettings: (newSettings: Partial<StoreSettings>) => void;
}

const defaultSettings: StoreSettings = {
    storeName: "ShopWave",
    storeDescription: "A taste of excellence, delivered to your door. Explore our menu and place your order.",
    storeIconUrl: "",
    googleMapsLink: "https://maps.google.com",
    contactEmail: "contact@shopwave.com",
    contactPhone: "+1 (234) 567-890",
    address: "123 Main St, Anytown, USA",
    social: {
        twitter: "https://x.com/shopwave",
        facebook: "https://facebook.com/shopwave",
        instagram: "https://instagram.com/shopwave",
        linkedin: "https://linkedin.com/company/shopwave",
    }
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useLocalStorage<StoreSettings>('store-settings', defaultSettings);

  const updateSettings = (newSettings: Partial<StoreSettings>) => {
    setSettings(prevSettings => ({ ...prevSettings, ...newSettings }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
