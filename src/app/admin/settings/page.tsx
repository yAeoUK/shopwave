
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Store Settings</CardTitle>
          <CardDescription>Manage your store's appearance and contact information.</CardDescription>
        </CardHeader>
        <CardContent>
            <p className='text-muted-foreground'>Settings management coming soon.</p>
        </CardContent>
      </Card>
    </div>
  );
}
