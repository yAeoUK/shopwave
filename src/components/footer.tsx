
'use client';

import { Logo } from "./logo";
import { Mail, MapPin, Phone, Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import Link from "next/link";
import { useLocation } from "react-router-dom";
import { ClientOnly } from "./client-only";
import { useSettings } from "@/contexts/settings-context";
import { useTranslation } from "@/contexts/language-context";

function FooterContent() {
    const pathname = useLocation().pathname;
  const { settings } = useSettings();
  const { t } = useTranslation();
  const isHomePage = pathname === '/';

  if (isHomePage) {
    return (
        <div className="grid gap-8 md:grid-cols-3">
        <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-xs">
                {t('footer.saas_desc')}
            </p>
            <p className="text-sm text-muted-foreground">
                {t('footer.copyright', { year: new Date().getFullYear(), name: "ShopWave"})}
            </p>
        </div>

        <div className="space-y-4">
            <h4 className="font-semibold text-foreground">{t('footer.contact_us')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
                <a href="tel:+19876543210" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone size={16} />
                <span>+1 (987) 654-3210</span>
                </a>
            </li>
            <li>
                <a href="mailto:sales@shopwave.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail size={16} />
                <span>sales@shopwave.com</span>
                </a>
            </li>
            </ul>
        </div>
        <div className="space-y-4">
            <h4 className="font-semibold text-foreground">{t('footer.follow_us')}</h4>
            <div className="flex items-center space-x-4">
            <a href="https://facebook.com/shopwave" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
            </a>
            <a href="https://instagram.com/shopwave" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
            </a>
            <a href="https://linkedin.com/company/shopwave" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={20} />
            </a>
            </div>
      </div>
    </div>
    )
  }

  return (
    <div className="grid gap-8 md:grid-cols-3">
        <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-xs">
                {settings.storeDescription}
            </p>
            <p className="text-sm text-muted-foreground">
                {t('footer.copyright', { year: new Date().getFullYear(), name: settings.storeName})}
            </p>
        </div>

        <div className="space-y-4">
            <h4 className="font-semibold text-foreground">{t('footer.contact_us')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
                <a href={`tel:${settings.contactPhone}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone size={16} />
                <span>{settings.contactPhone}</span>
                </a>
            </li>
            <li>
                <a href={`mailto:${settings.contactEmail}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail size={16} />
                <span>{settings.contactEmail}</span>
                </a>
            </li>
            <li>
                <a href={settings.googleMapsLink || `https://maps.google.com/?q=${encodeURIComponent(settings.address)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <MapPin size={16} />
                <span>{settings.address}</span>
                </a>
            </li>
            </ul>
        </div>
        <div className="space-y-4">
            <h4 className="font-semibold text-foreground">{t('footer.follow_us')}</h4>
            <div className="flex items-center space-x-4">
            {settings.social.twitter && (<a href={settings.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={20} />
            </a>)}
            {settings.social.facebook && (<a href={settings.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
            </a>)}
            {settings.social.instagram && (<a href={settings.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
            </a>)}
             {settings.social.linkedin && (<a href={settings.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={20} />
            </a>)}
            </div>
      </div>
    </div>
  );
}


export function Footer() {
  const pathname = usePathname();
  const isAdminPage = pathname.includes('/admin');

  if (isAdminPage) {
    return null;
  }

  return (
    <footer className="border-t bg-card">
      <div className="container py-8">
        <ClientOnly>
          <FooterContent />
        </ClientOnly>
      </div>
    </footer>
  );
}
