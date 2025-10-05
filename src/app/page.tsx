
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Info, RefreshCw, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { RequestDemoDialog } from '@/components/request-demo-dialog';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { useSettings } from '@/contexts/settings-context';
import { slugify } from '@/lib/utils';
import { useTranslation } from '@/contexts/language-context';

export default function LandingPage() {
  const [isDemoDialogOpen, setIsDemoDialogOpen] = useState(false);
  const { settings } = useSettings();
  const { t } = useTranslation();
  const storeUrl = `/${slugify(settings.storeName)}`;

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32 lg:py-40 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                {t('saas.hero_title')}
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                {t('saas.hero_subtitle')}
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button size="lg" onClick={() => setIsDemoDialogOpen(true)}>
                  {t('saas.request_demo')}
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href={storeUrl}>{t('saas.view_live_demo')}</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full py-20 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">{t('saas.key_features')}</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t('saas.features_title')}</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {t('saas.features_subtitle')}
                </p>
              </div>
            </div>
            <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3">
              <div className="grid gap-1 text-center">
                 <div className="bg-primary text-primary-foreground rounded-full p-3 justify-self-center">
                    <Info className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">{t('saas.feature_1_title')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t('saas.feature_1_desc')}
                </p>
              </div>
              <div className="grid gap-1 text-center">
                 <div className="bg-primary text-primary-foreground rounded-full p-3 justify-self-center">
                    <ShoppingCart className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">{t('saas.feature_2_title')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t('saas.feature_2_desc')}
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="bg-primary text-primary-foreground rounded-full p-3 justify-self-center">
                    <RefreshCw className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">{t('saas.feature_3_title')}</h3>
                <p className="text-sm text-muted-foreground">
                  {t('saas.feature_3_desc')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-20 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">{t('saas.pricing')}</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t('saas.pricing_title')}</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {t('saas.pricing_subtitle')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {/* Monthly Plan */}
              <Card>
                <CardHeader>
                  <CardTitle>{t('saas.monthly_plan')}</CardTitle>
                  <CardDescription>{t('saas.monthly_desc')}</CardDescription>
                  <div className="text-4xl font-bold pt-4">{t('saas.monthly_price')}</div>
                </CardHeader>
                <CardContent>
                </CardContent>
              </Card>

              {/* 3-Month Plan */}
              <Card className="border-primary shadow-lg relative">
                <Badge variant="secondary" className="absolute -top-3 left-1/2 -translate-x-1/2">{t('saas.save_10')}</Badge>
                <CardHeader>
                  <CardTitle>{t('saas.quarterly_plan')}</CardTitle>
                  <CardDescription>{t('saas.quarterly_desc')}</CardDescription>
                  <div className="text-4xl font-bold pt-4 break-words">{t('saas.quarterly_price')}</div>
                </CardHeader>
                <CardContent>
                </CardContent>
              </Card>

              {/* Yearly Plan */}
              <Card className="relative">
                <Badge variant="secondary" className="absolute -top-3 left-1/2 -translate-x-1/2">{t('saas.save_25')}</Badge>
                <CardHeader>
                  <CardTitle>{t('saas.yearly_plan')}</CardTitle>
                  <CardDescription>{t('saas.yearly_desc')}</CardDescription>
                  <div className="text-4xl font-bold pt-4">{t('saas.yearly_price')}</div>
                </CardHeader>
                <CardContent>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-20 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">{t('saas.cta_title')}</h2>
                    <p className="max-w-2xl text-muted-foreground md:text-xl">
                        {t('saas.cta_subtitle')}
                    </p>
                    <Button size="lg" className="mt-4" onClick={() => setIsDemoDialogOpen(true)}>
                        {t('saas.request_demo_today')}
                    </Button>
                </div>
            </div>
        </section>
      </main>
      <RequestDemoDialog open={isDemoDialogOpen} onOpenChange={setIsDemoDialogOpen} />
    </div>
  );
}
