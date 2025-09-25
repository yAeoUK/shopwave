import { Logo } from "./logo";
import { Mail, MapPin, Phone } from 'lucide-react';
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-8">
        <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-4">
                <Logo />
                <p className="text-sm text-muted-foreground max-w-xs">
                    The easiest way to launch your online store and grow your business.
                </p>
                 <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} ShopWave. All rights reserved.
                </p>
            </div>
            <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Contact Us</h4>
                 <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                        <Link href="tel:+1234567890" className="flex items-center gap-2 hover:text-primary transition-colors">
                           <Phone size={16} />
                           <span>+1 (234) 567-890</span>
                        </Link>
                    </li>
                     <li>
                        <Link href="mailto:contact@shopwave.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                           <Mail size={16} />
                           <span>contact@shopwave.com</span>
                        </Link>
                    </li>
                     <li>
                        <Link href="https://maps.google.com/?q=123+Main+St,Aniville,USA" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                           <MapPin size={16} />
                           <span>123 Main St, Anytown, USA</span>
                        </Link>
                    </li>
                 </ul>
            </div>
             <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Follow Us</h4>
                <p className="text-sm text-muted-foreground">
                    Join our community on social media.
                </p>
                {/* Placeholder for social media icons */}
             </div>
        </div>
      </div>
    </footer>
  );
}
