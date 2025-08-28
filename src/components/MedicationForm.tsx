import { useState } from 'react';
import { Pill } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { storage } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';

export default function MedicationForm({ onSuccess }: { onSuccess?: () => void }) {
  const { toast } = useToast();
  const [medication, setMedication] = useState({
    name: '',
    dose: '',
    time: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medication.name || !medication.dose || !medication.time) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    storage.addMedication(medication);
    toast({
      title: "Medication Logged",
      description: `${medication.name} has been recorded.`,
    });
    
    setMedication({ name: '', dose: '', time: '', notes: '' });
    onSuccess?.();
  };

  return (
    <Card className="shadow-card hover:shadow-md transition-shadow duration-200">
      <CardHeader className="bg-gradient-subtle">
        <CardTitle className="flex items-center gap-2 text-medication">
          <Pill className="h-5 w-5" />
          Log Medication
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="med-name">Medication Name *</Label>
            <Input
              id="med-name"
              value={medication.name}
              onChange={(e) => setMedication({ ...medication, name: e.target.value })}
              placeholder="e.g., Aspirin"
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label htmlFor="dose">Dose *</Label>
            <Input
              id="dose"
              value={medication.dose}
              onChange={(e) => setMedication({ ...medication, dose: e.target.value })}
              placeholder="e.g., 100mg"
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label htmlFor="time">Time *</Label>
            <Input
              id="time"
              type="time"
              value={medication.time}
              onChange={(e) => setMedication({ ...medication, time: e.target.value })}
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label htmlFor="med-notes">Notes</Label>
            <Textarea
              id="med-notes"
              value={medication.notes}
              onChange={(e) => setMedication({ ...medication, notes: e.target.value })}
              placeholder="Any additional notes"
              className="mt-1"
              rows={2}
            />
          </div>
          <Button type="submit" variant="medication" className="w-full">
            Log Medication
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}