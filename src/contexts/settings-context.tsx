
'use client';

import { createContext, useContext, ReactNode, useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { useAuth } from './auth-context';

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
  isLoading: boolean;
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

async function getSettings(storeName: string): Promise<StoreSettings> {
    try {
        const res = await fetch(`/api/settings?store=${storeName}`);
        if (!res.ok) {
            const errorData = await res.json().catch(() => ({ message: 'Failed to fetch settings' }));
            throw new Error(errorData.message);
        }
        return res.json();
    } catch (e: any) {
        console.error('getSettings error:', e.message);
        return defaultSettings;
    }
}

async function saveSettings(settings: StoreSettings, storeId: string): Promise<StoreSettings> {
    const payload = { ...settings, storeId };
    try {
        const res = await fetch(`/api/settings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
        if (!res.ok) {
            const errorData = await res.json().catch(() => ({ message: 'Failed to save settings' }));
            throw new Error(errorData.message);
        }
        return res.json();
    } catch (e: any) {
        console.error('saveSettings error:', e.message);
        throw new Error(`Network error: ${e.message}`);
    }
}


export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<StoreSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);
  const params = useParams();
  const storeName = params.store_name as string;
  const { user } = useAuth();
  
  const fetchSettings = useCallback(async () => {
    if (!storeName) {
        setIsLoading(false);
        return;
    };
    setIsLoading(true);
    const fetchedSettings = await getSettings(storeName);
    setSettings(fetchedSettings);
    setIsLoading(false);
  }, [storeName]);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);


  const updateSettings = async (newSettings: Partial<StoreSettings>) => {
    if (!user?.storeId) return;
    const updated = { ...settings, ...newSettings };
    setSettings(updated); // Optimistic update
    try {
        const result = await saveSettings(updated, user.storeId);
        if (result) {
            setSettings(result); // Sync with server response
        } else {
            // Handle error, maybe revert
            fetchSettings();
        }
    } catch(e) {
        console.error("Failed to update settings", e);
        fetchSettings(); // Revert on error
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, isLoading }}>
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
