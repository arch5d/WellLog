import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { storage } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';

export default function MealForm({ onSuccess }: { onSuccess?: () => void }) {
  const { toast } = useToast();
  const [meal, setMeal] = useState({
    time: '',
    items: '',
    calories: 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meal.time || !meal.items) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    storage.addMeal(meal);
    toast({
      title: "Meal Logged",
      description: "Your meal has been recorded.",
    });
    
    setMeal({ time: '', items: '', calories: 0 });
    onSuccess?.();
  };

  return (
    <Card className="shadow-card hover:shadow-md transition-shadow duration-200">
      <CardHeader className="bg-gradient-subtle">
        <CardTitle className="flex items-center gap-2 text-meal">
          <Utensils className="h-5 w-5" />
          Log Meal
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="meal-time">Time *</Label>
            <Input
              id="meal-time"
              type="time"
              value={meal.time}
              onChange={(e) => setMeal({ ...meal, time: e.target.value })}
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label htmlFor="items">Items Eaten *</Label>
            <Textarea
              id="items"
              value={meal.items}
              onChange={(e) => setMeal({ ...meal, items: e.target.value })}
              placeholder="e.g., Chicken salad, apple, water"
              className="mt-1"
              rows={3}
              required
            />
          </div>
          <div>
            <Label htmlFor="calories">Calories (optional)</Label>
            <Input
              id="calories"
              type="number"
              value={meal.calories || ''}
              onChange={(e) => setMeal({ ...meal, calories: parseInt(e.target.value) || 0 })}
              placeholder="e.g., 500"
              className="mt-1"
            />
          </div>
          <Button type="submit" variant="meal" className="w-full">
            Log Meal
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}