import { useState } from 'react';
import { FileDown, FileJson, Trash2, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { storage } from '@/lib/storage';
import { exportAsJSON, exportAsPDF } from '@/lib/export';
import { useToast } from '@/hooks/use-toast';
import ProfileForm from './ProfileForm';
import MedicationForm from './MedicationForm';
import MealForm from './MealForm';
import SleepForm from './SleepForm';
import RecentActivity from './RecentActivity';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function Dashboard() {
  const { toast } = useToast();
  const [refreshKey, setRefreshKey] = useState(0);

  const handleClearData = () => {
    storage.clearAll();
    setRefreshKey(prev => prev + 1);
    toast({
      title: "Data Cleared",
      description: "All health data has been removed.",
    });
    window.location.reload();
  };

  const handleExportJSON = () => {
    exportAsJSON();
    toast({
      title: "Export Complete",
      description: "Your data has been exported as JSON.",
    });
  };

  const handleExportPDF = () => {
    exportAsPDF();
    toast({
      title: "PDF Ready",
      description: "Use the print dialog to save as PDF.",
    });
  };

  const refreshActivity = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-primary text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Activity className="h-8 w-8" />
              <h1 className="text-2xl font-bold">HealthTracker</h1>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleExportJSON}
                variant="outline"
                className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                size="sm"
              >
                <FileJson className="h-4 w-4 mr-2" />
                Export JSON
              </Button>
              <Button
                onClick={handleExportPDF}
                variant="outline"
                className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                size="sm"
              >
                <FileDown className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="bg-white/10 text-white border-white/20 hover:bg-destructive hover:border-destructive"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear Data
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete all your health tracking data. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleClearData}>Clear All Data</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Forms Section */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="medication" className="w-full">
              <TabsList className="grid grid-cols-4 w-full mb-6">
                <TabsTrigger value="medication">Medication</TabsTrigger>
                <TabsTrigger value="meal">Meal</TabsTrigger>
                <TabsTrigger value="sleep">Sleep</TabsTrigger>
                <TabsTrigger value="profile">Profile</TabsTrigger>
              </TabsList>
              
              <TabsContent value="medication" className="animate-fade-in">
                <MedicationForm onSuccess={refreshActivity} />
              </TabsContent>
              
              <TabsContent value="meal" className="animate-fade-in">
                <MealForm onSuccess={refreshActivity} />
              </TabsContent>
              
              <TabsContent value="sleep" className="animate-fade-in">
                <SleepForm onSuccess={refreshActivity} />
              </TabsContent>
              
              <TabsContent value="profile" className="animate-fade-in">
                <ProfileForm />
              </TabsContent>
            </Tabs>
          </div>

          {/* Recent Activity Section */}
          <div className="lg:col-span-1">
            <RecentActivity key={refreshKey} />
          </div>
        </div>
      </main>
    </div>
  );
}