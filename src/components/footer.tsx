'use client';

import { Logo } from "./logo";
import { Mail, MapPin, Phone, Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  const isSaaSPage = pathname === '/';

  return (
    <footer className="border-t bg-card">
      <div className="container py-8">
        <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-4">
                <Logo />
                <p className="text-sm text-muted-foreground max-w-xs">
                    {isSaaSPage 
                        ? "The easiest way to launch your online store and grow your business."
                        : "A taste of excellence, delivered to your door. Explore our menu and place your order."
                    }
                </p>
                 <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} ShopWave. All rights reserved.
                </p>
            </div>

            <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Contact Us</h4>
                 <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                        <a href={isSaaSPage ? "tel:+19876543210" : "tel:+1234567890"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                           <Phone size={16} />
                           <span>{isSaaSPage ? "+1 (987) 654-3210" : "+1 (234) 567-890"}</span>
                        </a>
                    </li>
                     <li>
                        <a href={isSaaSPage ? "mailto:sales@shopwave.com" : "mailto:contact@shopwave.com"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                           <Mail size={16} />
                           <span>{isSaaSPage ? "sales@shopwave.com" : "contact@shopwave.com"}</span>
                        </a>
                    </li>
                     <li>
                        <a href={isSaaSPage ? "https://maps.google.com/?q=456+Tech+Ave,SaaS+City,USA" : "https://maps.google.com/?q=123+Main+St,Aniville,USA"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                           <MapPin size={16} />
                           <span>{isSaaSPage ? "456 Tech Ave, SaaS City, USA" : "123 Main St, Anytown, USA"}</span>
                        </a>
                    </li>
                 </ul>
            </div>
             <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Follow Us</h4>
                 <div className="flex items-center space-x-4">
                    <a href="https://x.com/shopwave" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors">
                        <Twitter size={20} />
                    </a>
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
      </div>
    </footer>
  );
}
