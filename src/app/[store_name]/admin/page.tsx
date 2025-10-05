
'use client';

import { useTranslation } from "@/contexts/language-context";

export default function AdminPage() {
    const { t } = useTranslation();
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">{t('admin.dashboard')}</h1>
            
            <div>
              <p className="text-muted-foreground">{t('admin.welcome_dashboard')}</p>
            </div>
        </div>
    );
}
