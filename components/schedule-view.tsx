'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Clock, Calendar, CheckCircle } from 'lucide-react';

interface ScheduleItem {
  id: string;
  title: string;
  description?: string;
  start_time?: string;
  type: string;
  status: string;
}

export function ScheduleView() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);

  useEffect(() => {
    // Default schedule items
    const defaultSchedule: ScheduleItem[] = [
      {
        id: '1',
        title: 'Morning AI Articles',
        description: 'Daily digest of OpenClaw and AI industry news',
        start_time: '07:00',
        type: 'automation',
        status: 'scheduled'
      },
      {
        id: '2',
        title: 'Dealership Outreach',
        description: 'Send cold emails to target dealerships',
        type: 'task',
        status: 'pending'
      },
      {
        id: '3',
        title: 'Mission Control Check',
        description: 'Review active missions and agent status',
        type: 'review',
        status: 'pending'
      }
    ];
    setSchedule(defaultSchedule);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'in_progress': return <Clock className="w-4 h-4 text-yellow-500" />;
      default: return <Calendar className="w-4 h-4 text-gray-500" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'automation': return 'bg-purple-500/20 text-purple-400 border-purple-500';
      case 'task': return 'bg-blue-500/20 text-blue-400 border-blue-500';
      case 'review': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Schedule & Automation</h2>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Event
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Today's Schedule */}
        <Card className="bg-[#141414] border-gray-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-500" />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {schedule.map(item => (
                <div key={item.id} className="flex items-start gap-3 p-3 bg-[#1a1a1a] rounded-lg">
                  {getStatusIcon(item.status)}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-white font-medium">{item.title}</p>
                      <Badge variant="outline" className={`text-xs ${getTypeColor(item.type)}`}>
                        {item.type}
                      </Badge>
                    </div>
                    {item.description && (
                      <p className="text-sm text-gray-400">{item.description}</p>
                    )}
                    {item.start_time && (
                      <p className="text-xs text-gray-500 mt-1">{item.start_time}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recurring Tasks */}
        <Card className="bg-[#141414] border-gray-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-500" />
              Recurring Automation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-lg">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <div className="flex-1">
                  <p className="text-white font-medium">Daily AI Articles</p>
                  <p className="text-sm text-gray-400">Every day at 7:00 AM</p>
                </div>
                <Badge variant="outline" className="border-green-500 text-green-400">Active</Badge>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-lg">
                <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                <div className="flex-1">
                  <p className="text-white font-medium">Weekly Report</p>
                  <p className="text-sm text-gray-400">Every Monday at 9:00 AM</p>
                </div>
                <Badge variant="outline" className="border-gray-500 text-gray-400">Paused</Badge>
              </div>

              <div className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-lg">
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <div className="flex-1">
                  <p className="text-white font-medium">Health Check</p>
                  <p className="text-sm text-gray-400">Every 30 minutes</p>
                </div>
                <Badge variant="outline" className="border-yellow-500 text-yellow-400">Pending Setup</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}