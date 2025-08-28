import { useState } from 'react';
import { Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { storage } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';

export default function SleepForm({ onSuccess }: { onSuccess?: () => void }) {
  const { toast } = useToast();
  const [sleep, setSleep] = useState({
    bedtime: '',
    wakeTime: '',
    quality: 'good' as 'poor' | 'fair' | 'good' | 'excellent',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sleep.bedtime || !sleep.wakeTime) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    storage.addSleep(sleep);
    toast({
      title: "Sleep Logged",
      description: "Your sleep data has been recorded.",
    });
    
    setSleep({ bedtime: '', wakeTime: '', quality: 'good' });
    onSuccess?.();
  };

  return (
    <Card className="shadow-card hover:shadow-md transition-shadow duration-200">
      <CardHeader className="bg-gradient-subtle">
        <CardTitle className="flex items-center gap-2 text-sleep">
          <Moon className="h-5 w-5" />
          Log Sleep
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="bedtime">Bedtime *</Label>
            <Input
              id="bedtime"
              type="time"
              value={sleep.bedtime}
              onChange={(e) => setSleep({ ...sleep, bedtime: e.target.value })}
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label htmlFor="wake-time">Wake Time *</Label>
            <Input
              id="wake-time"
              type="time"
              value={sleep.wakeTime}
              onChange={(e) => setSleep({ ...sleep, wakeTime: e.target.value })}
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label>Sleep Quality *</Label>
            <RadioGroup
              value={sleep.quality}
              onValueChange={(value) => setSleep({ ...sleep, quality: value as typeof sleep.quality })}
              className="mt-2 space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="poor" id="poor" />
                <Label htmlFor="poor" className="font-normal">Poor</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="fair" id="fair" />
                <Label htmlFor="fair" className="font-normal">Fair</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="good" id="good" />
                <Label htmlFor="good" className="font-normal">Good</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="excellent" id="excellent" />
                <Label htmlFor="excellent" className="font-normal">Excellent</Label>
              </div>
            </RadioGroup>
          </div>
          <Button type="submit" variant="sleep" className="w-full">
            Log Sleep
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}