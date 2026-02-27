import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CommandCenter } from '@/components/command-center';
import { KanbanBoard } from '@/components/kanban-board';
import { AgentRoster } from '@/components/agent-roster';
import { ScheduleView } from '@/components/schedule-view';
import { Sidebar } from '@/components/sidebar';

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-[#0a0a0a]">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          <header className="mb-6">
            <h1 className="text-3xl font-bold text-white">Mission Control</h1>
            <p className="text-gray-400">Vizbiz AI-Powered Command Center</p>
          </header>
          
          <Tabs defaultValue="command" className="space-y-4">
            <TabsList className="bg-[#141414] border border-gray-800">
              <TabsTrigger value="command" className="data-[state=active]:bg-blue-600">
                🎯 Command Center
              </TabsTrigger>
              <TabsTrigger value="kanban" className="data-[state=active]:bg-blue-600">
                📋 Missions
              </TabsTrigger>
              <TabsTrigger value="agents" className="data-[state=active]:bg-blue-600">
                🤖 Agents
              </TabsTrigger>
              <TabsTrigger value="schedule" className="data-[state=active]:bg-blue-600">
                📅 Schedule
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="command" className="space-y-4">
              <CommandCenter />
            </TabsContent>
            
            <TabsContent value="kanban" className="space-y-4">
              <KanbanBoard />
            </TabsContent>
            
            <TabsContent value="agents" className="space-y-4">
              <AgentRoster />
            </TabsContent>
            
            <TabsContent value="schedule" className="space-y-4">
              <ScheduleView />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}