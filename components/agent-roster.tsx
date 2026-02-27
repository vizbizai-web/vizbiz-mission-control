'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, CheckCircle, Clock, AlertCircle, Zap } from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  emoji: string;
  role: string;
  status: string;
  current_task?: string;
  capabilities: string;
  last_activity?: string;
}

export function AgentRoster() {
  const [agents, setAgents] = useState<Agent[]>([]);

  useEffect(() => {
    fetch('/api/agents')
      .then(r => r.json())
      .then(data => setAgents(data.agents || []));
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'busy': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-red-500" />;
      default: return <Zap className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Agent Roster</h2>
        <Badge variant="outline" className="border-blue-500 text-blue-400">
          {agents.filter(a => a.status === 'active').length} Active
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {agents.map(agent => (
          <Card key={agent.id} className="bg-[#141414] border-gray-800">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600">
                      <AvatarFallback className="text-2xl">{agent.emoji}</AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full ${getStatusColor(agent.status)} border-2 border-[#141414]`}></div>
                  </div>
                  <div>
                    <CardTitle className="text-white text-lg">{agent.name}</CardTitle>
                    <p className="text-sm text-gray-400">{agent.role}</p>
                  </div>
                </div>
                {getStatusIcon(agent.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Current Task</p>
                <p className="text-gray-300 text-sm">{agent.current_task || 'Idle - Awaiting assignment'}</p>
              </div>
              
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Capabilities</p>
                <p className="text-gray-400 text-sm">{agent.capabilities}</p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)}`}></div>
                <span className="text-sm text-gray-400 capitalize">{agent.status}</span>
                {agent.last_activity && (
                  <span className="text-xs text-gray-600 ml-auto">
                    Last active: {new Date(agent.last_activity).toLocaleTimeString()}
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}