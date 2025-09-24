import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <Logo />
            <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} ShopWave. All rights reserved.
            </p>
        </div>
      </div>
    </footer>
  );
}
