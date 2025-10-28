
'use client';

import { createContext, useContext, ReactNode, useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from './auth-context';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from './language-context';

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

async function getSettings(storeName: string, locale: string): Promise<StoreSettings> {
    const res = await fetch(`/api/settings?store=${storeName}`, {
        headers: { 'Accept-Language': locale }
    });
    if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: 'Failed to fetch settings' }));
        throw new Error(errorData.message);
    }
    return res.json();
}

async function saveSettings(settings: StoreSettings, storeId: string, locale: string): Promise<StoreSettings> {
    const payload = { ...settings, storeId };
    const res = await fetch(`/api/settings`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Accept-Language': locale
        },
        body: JSON.stringify(payload),
    });
    if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: 'Failed to save settings' }));
        throw new Error(errorData.message);
    }
    return res.json();
}


export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<StoreSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);
  const params = useParams();
  const storeName = params.store_name as string;
  const { user } = useAuth();
  const { toast } = useToast();
  const { locale } = useLanguage();
  
  const fetchSettings = useCallback(async () => {
    if (!storeName) {
        setSettings(defaultSettings);
        setIsLoading(false);
        return;
    };
    setIsLoading(true);
    try {
        const fetchedSettings = await getSettings(storeName, locale);
        setSettings(fetchedSettings);
    } catch(e: any) {
        toast({
            variant: "destructive",
            title: "Failed to load settings",
            description: e.message,
        });
        setSettings(defaultSettings); // Fallback to default on error
    } finally {
        setIsLoading(false);
    }
  }, [storeName, toast, locale]);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);


  const updateSettings = async (newSettings: Partial<StoreSettings>) => {
    if (!user?.storeId) {
        toast({ variant: "destructive", title: "Authentication Error", description: "You need to be logged in to change settings."});
        return;
    };
    const updated = { ...settings, ...newSettings };
    setSettings(updated); // Optimistic update
    try {
        const result = await saveSettings(updated, user.storeId, locale);
        setSettings(result); // Sync with server response
        toast({ title: "Settings saved", description: "Your store settings have been updated." });
    } catch(e: any) {
        toast({
            variant: "destructive",
            title: "Failed to save settings",
            description: e.message,
        });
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
