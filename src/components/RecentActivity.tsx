import { useEffect, useState } from 'react';
import { Clock, Pill, Utensils, Moon } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { storage } from '@/lib/storage';
import { MedicationLog, MealLog, SleepLog } from '@/types/health';

export default function RecentActivity() {
  const [logs, setLogs] = useState<Array<MedicationLog | MealLog | SleepLog>>([]);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = () => {
    const recentLogs = storage.getRecentLogs(10);
    setLogs(recentLogs);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getLogIcon = (log: MedicationLog | MealLog | SleepLog) => {
    if ('dose' in log) return <Pill className="h-4 w-4 text-medication" />;
    if ('calories' in log) return <Utensils className="h-4 w-4 text-meal" />;
    return <Moon className="h-4 w-4 text-sleep" />;
  };

  const getLogType = (log: MedicationLog | MealLog | SleepLog) => {
    if ('dose' in log) return 'medication';
    if ('calories' in log) return 'meal';
    return 'sleep';
  };

  const getLogDetails = (log: MedicationLog | MealLog | SleepLog) => {
    if ('dose' in log) {
      return (
        <>
          <p className="font-medium">{log.name}</p>
          <p className="text-sm text-muted-foreground">{log.dose} at {log.time}</p>
          {log.notes && <p className="text-sm text-muted-foreground italic">{log.notes}</p>}
        </>
      );
    }
    if ('calories' in log) {
      return (
        <>
          <p className="font-medium">Meal at {log.time}</p>
          <p className="text-sm text-muted-foreground">{log.items}</p>
          {log.calories > 0 && (
            <p className="text-sm text-muted-foreground">{log.calories} calories</p>
          )}
        </>
      );
    }
    // Sleep log
    const sleepLog = log as SleepLog;
    return (
      <>
        <p className="font-medium">Sleep: {sleepLog.bedtime} - {sleepLog.wakeTime}</p>
        <p className="text-sm text-muted-foreground">Quality: {sleepLog.quality}</p>
      </>
    );
  };

  return (
    <Card className="shadow-card hover:shadow-md transition-shadow duration-200">
      <CardHeader className="bg-gradient-subtle">
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        {logs.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No activity logged yet. Start tracking your health!
          </p>
        ) : (
          <div className="space-y-4">
            {logs.map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors animate-fade-in"
              >
                <div className="mt-1">{getLogIcon(log)}</div>
                <div className="flex-1">
                  {getLogDetails(log)}
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className="text-xs">
                      {getLogType(log)}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(log.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}