'use client';

import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useSettings } from '@/contexts/settings-context';
import { Textarea } from '@/components/ui/textarea';
import { ChangeEvent } from 'react';

const settingsFormSchema = z.object({
  storeName: z.string().min(2, { message: 'Store name must be at least 2 characters.' }),
  storeDescription: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  storeIconUrl: z.string().url().or(z.literal('')),
  contactEmail: z.string().email({ message: 'Please enter a valid email.' }),
  contactPhone: z.string().min(10, { message: 'Phone number must be at least 10 digits.' }),
  address: z.string().min(10, { message: 'Address is required.' }),
  googleMapsLink: z.string().url({ message: 'Please enter a valid Google Maps URL.' }).or(z.literal('')),
  social: z.object({
    twitter: z.string().url().or(z.literal('')),
    facebook: z.string().url().or(z.literal('')),
    instagram: z.string().url().or(z.literal('')),
    linkedin: z.string().url().or(z.literal('')),
  }),
});

export default function AdminSettingsPage() {
    const { settings, updateSettings } = useSettings();
    const { toast } = useToast();

    const form = useForm<z.infer<typeof settingsFormSchema>>({
        resolver: zodResolver(settingsFormSchema),
        defaultValues: settings,
    });

    function onSubmit(values: z.infer<typeof settingsFormSchema>) {
        updateSettings(values);
        toast({
            title: 'Settings Saved',
            description: 'Your store settings have been updated successfully.',
        });
    }

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>, field: any) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                field.onChange(base64String);
            };
            reader.readAsDataURL(file);
        }
    };


  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Store Settings</CardTitle>
          <CardDescription>Manage your store's appearance and contact information.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
                    <FormField
                        control={form.control}
                        name="storeName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Store Name</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="storeDescription"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Store Description</FormLabel>
                                <FormControl><Textarea {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="storeIconUrl"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Store Icon</FormLabel>
                                <FormControl>
                                    <Input 
                                        type="file" 
                                        accept="image/*"
                                        onChange={(e) => handleFileChange(e, field)} 
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    
                    <h3 className="text-lg font-medium border-t pt-6">Contact Information</h3>
                    <FormField
                        control={form.control}
                        name="contactEmail"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Contact Email</FormLabel>
                                <FormControl><Input type="email" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="contactPhone"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Contact Phone</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Store Address</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="googleMapsLink"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Google Maps Link</FormLabel>
                                <FormControl><Input placeholder="https://maps.google.com/..." {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <h3 className="text-lg font-medium border-t pt-6">Social Media</h3>
                     <FormField
                        control={form.control}
                        name="social.twitter"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>X (Twitter) URL</FormLabel>
                                <FormControl><Input placeholder="https://x.com/yourhandle" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="social.facebook"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Facebook URL</FormLabel>
                                <FormControl><Input placeholder="https://facebook.com/yourpage" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="social.instagram"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Instagram URL</FormLabel>
                                <FormControl><Input placeholder="https://instagram.com/yourhandle" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="social.linkedin"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>LinkedIn URL</FormLabel>
                                <FormControl><Input placeholder="https://linkedin.com/company/yourcompany" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    
                    <Button type="submit">Save Settings</Button>
                </form>
            </Form>
        </CardContent>
      </Card>
    </div>
  );
}
