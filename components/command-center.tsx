'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, CheckCircle, Clock, AlertCircle, TrendingUp, Target, Zap } from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  emoji: string;
  status: string;
  current_task?: string;
}

interface Task {
  id: string;
  title: string;
  status: string;
  priority: string;
}

export function CommandCenter() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/agents').then(r => r.json()),
      fetch('/api/tasks').then(r => r.json())
    ]).then(([agentsData, tasksData]) => {
      setAgents(agentsData.agents || []);
      setTasks(tasksData.tasks || []);
      setLoading(false);
    });
  }, []);

  const activeAgents = agents.filter(a => a.status === 'active').length;
  const pendingTasks = tasks.filter(t => t.status === 'in_progress').length;
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const highPriorityTasks = tasks.filter(t => t.priority === 'high' && t.status !== 'done').length;

  if (loading) {
    return <div className="text-gray-400">Loading mission data...</div>;
  }

  return (
    <div className="space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-[#141414] border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Active Agents</p>
                <p className="text-2xl font-bold text-white">{activeAgents}</p>
              </div>
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#141414] border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">In Progress</p>
                <p className="text-2xl font-bold text-white">{pendingTasks}</p>
              </div>
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#141414] border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Completed</p>
                <p className="text-2xl font-bold text-white">{completedTasks}</p>
              </div>
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#141414] border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">High Priority</p>
                <p className="text-2xl font-bold text-white">{highPriorityTasks}</p>
              </div>
              <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-2 gap-4">
        {/* Today's Priorities */}
        <Card className="bg-[#141414] border-gray-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-500" />
              Today's Priorities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {tasks.filter(t => t.priority === 'high' && t.status !== 'done').slice(0, 5).map(task => (
                <div key={task.id} className="flex items-center gap-3 p-2 bg-[#1a1a1a] rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <span className="text-gray-300 flex-1">{task.title}</span>
                  <Badge variant="outline" className="border-red-500 text-red-400">High</Badge>
                </div>
              ))}
              {tasks.filter(t => t.priority === 'high' && t.status !== 'done').length === 0 && (
                <p className="text-gray-500 italic">No high priority tasks</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Agent Activity */}
        <Card className="bg-[#141414] border-gray-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-500" />
              Agent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {agents.map(agent => (
                <div key={agent.id} className="flex items-center gap-3 p-2 bg-[#1a1a1a] rounded-lg">
                  <span className="text-2xl">{agent.emoji}</span>
                  <div className="flex-1">
                    <p className="text-white font-medium">{agent.name}</p>
                    <p className="text-sm text-gray-400">{agent.current_task || 'Idle'}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    agent.status === 'active' ? 'bg-green-500' :
                    agent.status === 'busy' ? 'bg-yellow-500' :
                    'bg-gray-500'
                  }`}></div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-[#141414] border-gray-800">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <span className="text-gray-300">Mission Control is operational. All systems green.</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}