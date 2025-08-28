import { useState, useEffect } from 'react';
import { User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { storage } from '@/lib/storage';
import { UserProfile } from '@/types/health';
import { useToast } from '@/hooks/use-toast';

export default function ProfileForm() {
  const { toast } = useToast();
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    age: 0,
    notes: '',
  });

  useEffect(() => {
    const data = storage.getData();
    if (data.profile) {
      setProfile(data.profile);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    storage.saveProfile(profile);
    toast({
      title: "Profile Updated",
      description: "Your profile has been saved successfully.",
    });
  };

  return (
    <Card className="shadow-card hover:shadow-md transition-shadow duration-200">
      <CardHeader className="bg-gradient-subtle">
        <CardTitle className="flex items-center gap-2 text-profile">
          <User className="h-5 w-5" />
          User Profile
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              placeholder="Your name"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              value={profile.age || ''}
              onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) || 0 })}
              placeholder="Your age"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={profile.notes}
              onChange={(e) => setProfile({ ...profile, notes: e.target.value })}
              placeholder="Any health notes or conditions"
              className="mt-1"
              rows={3}
            />
          </div>
          <Button type="submit" className="w-full bg-profile hover:bg-profile/90">
            Save Profile
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}