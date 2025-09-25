'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Info, RefreshCw, ShoppingCart, Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { RequestDemoDialog } from '@/components/request-demo-dialog';
import { useState } from 'react';

export default function LandingPage() {
  const [isDemoDialogOpen, setIsDemoDialogOpen] = useState(false);
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32 lg:py-40 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
              <div className="flex flex-col justify-center space-y-4">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Your Online Store, Effortlessly Launched
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  ShopWave provides small businesses with a powerful, easy-to-use platform to create a beautiful online presence and start selling in minutes.
                </p>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" onClick={() => setIsDemoDialogOpen(true)}>
                    Request a Demo
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/shopwave">View Live Demo</Link>
                  </Button>
                </div>
              </div>
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <Image
                  alt="Hero"
                  className="object-cover"
                  src="https://picsum.photos/seed/saas-hero/1200/675"
                  data-ai-hint="online store laptop"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full py-20 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Everything You Need to Succeed</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From stunning product displays to a seamless checkout experience, we&apos;ve got you covered.
                </p>
              </div>
            </div>
            <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3">
              <div className="grid gap-1 text-center">
                 <div className="bg-primary text-primary-foreground rounded-full p-3 justify-self-center">
                    <Info className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">Detailed Product Showcase</h3>
                <p className="text-sm text-muted-foreground">
                  Beautifully display your products with rich details, descriptions, and high-quality images that captivate customers.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                 <div className="bg-primary text-primary-foreground rounded-full p-3 justify-self-center">
                    <ShoppingCart className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">Seamless Cart & Checkout</h3>
                <p className="text-sm text-muted-foreground">
                  An intuitive shopping cart and a streamlined checkout process to convert visitors into loyal customers.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="bg-primary text-primary-foreground rounded-full p-3 justify-self-center">
                    <RefreshCw className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">Always Up-to-Date</h3>
                <p className="text-sm text-muted-foreground">
                  Manage your inventory, update product information, and see your changes live instantly. No delays, no hassle.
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
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Pricing</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Simple, Transparent Pricing</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Choose the plan that&apos;s right for your business. No hidden fees, ever.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {/* Monthly Plan */}
              <Card>
                <CardHeader>
                  <CardTitle>Monthly</CardTitle>
                  <CardDescription>Perfect for getting started and testing the waters.</CardDescription>
                  <div className="text-4xl font-bold pt-4">$10<span className="text-xl font-normal text-muted-foreground">/month</span></div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />Unlimited Products</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />Custom Domain</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />24/7 Support</li>
                  </ul>
                  <Button className="w-full">Get Started</Button>
                </CardContent>
              </Card>

              {/* 3-Month Plan */}
              <Card className="border-primary shadow-lg">
                <CardHeader>
                  <CardTitle>3 Months</CardTitle>
                  <CardDescription>A great balance of commitment and savings.</CardDescription>
                  <div className="text-4xl font-bold pt-4">$25<span className="text-xl font-normal text-muted-foreground">/quarter</span></div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                     <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />Unlimited Products</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />Custom Domain</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />24/7 Support</li>
                  </ul>
                  <Button className="w-full">Get Started</Button>
                </CardContent>
              </Card>

              {/* Yearly Plan */}
              <Card>
                <CardHeader>
                  <CardTitle>Yearly</CardTitle>
                  <CardDescription>Maximize your savings with our annual plan.</CardDescription>
                  <div className="text-4xl font-bold pt-4">$90<span className="text-xl font-normal text-muted-foreground">/year</span></div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                     <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />Unlimited Products</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />Custom Domain</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />24/7 Support</li>
                  </ul>
                  <Button className="w-full">Get Started</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-20 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Ready to Grow Your Business?</h2>
                    <p className="max-w-2xl text-muted-foreground md:text-xl">
                        Let us show you how ShopWave can transform your online presence. Get in touch for a personalized demo.
                    </p>
                    <Button size="lg" className="mt-4" onClick={() => setIsDemoDialogOpen(true)}>
                        Request a Demo Today
                    </Button>
                </div>
            </div>
        </section>
      </main>
      <RequestDemoDialog open={isDemoDialogOpen} onOpenChange={setIsDemoDialogOpen} />
    </div>
  );
}
