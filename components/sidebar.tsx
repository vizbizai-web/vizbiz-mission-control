'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Target, LayoutDashboard, ClipboardList, Users, Calendar, LogOut } from 'lucide-react';

export function Sidebar() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  return (
    <aside className="w-64 bg-[#141414] border-r border-gray-800 flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-white">Vizbiz</h2>
            <p className="text-xs text-gray-400">Mission Control</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-[#1a1a1a]">
          <LayoutDashboard className="w-4 h-4 mr-3" />
          Dashboard
        </Button>
        <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-[#1a1a1a]">
          <ClipboardList className="w-4 h-4 mr-3" />
          Missions
        </Button>
        <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-[#1a1a1a]">
          <Users className="w-4 h-4 mr-3" />
          Agents
        </Button>
        <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-[#1a1a1a]">
          <Calendar className="w-4 h-4 mr-3" />
          Schedule
        </Button>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <Button 
          variant="ghost" 
          className="w-full justify-start text-gray-400 hover:text-white hover:bg-[#1a1a1a]"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-3" />
          Logout
        </Button>
      </div>
    </aside>
  );
}