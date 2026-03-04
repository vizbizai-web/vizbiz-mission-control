'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GOLF_DATA, GolfRound, GolfGoal, SwingTip, EquipmentDeal, CourseInfo } from '@/lib/golf-data';
import { Flag, Target, TrendingUp, ShoppingCart, MapPin, Trophy, Wind, Cloud } from 'lucide-react';

export function GolfDashboard() {
  const { rounds, goals, swingTips, equipmentDeals, localCourses } = GOLF_DATA;

  const calculateHandicap = () => {
    if (rounds.length === 0) return 'N/A';
    const avgScore = rounds.reduce((sum, r) => sum + r.score, 0) / rounds.length;
    return (avgScore - 72).toFixed(1);
  };

  const calculateFairwayPercentage = () => {
    if (rounds.length === 0) return 0;
    const total = rounds.reduce((sum, r) => sum + (r.fairwaysHit / r.fairwaysTotal), 0);
    return Math.round((total / rounds.length) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Handicap</p>
                <p className="text-2xl font-bold text-white">{calculateHandicap()}</p>
              </div>
              <Trophy className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Rounds Played</p>
                <p className="text-2xl font-bold text-white">{rounds.length}</p>
              </div>
              <Flag className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Fairways Hit</p>
                <p className="text-2xl font-bold text-white">{calculateFairwayPercentage()}%</p>
              </div>
              <Target className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Goals Active</p>
                <p className="text-2xl font-bold text-white">{goals.length}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Swing Tips */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="w-5 h-5 text-green-500" />
            Swing Tips of the Week
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {swingTips.map((tip) => (
              <div key={tip.id} className="p-4 bg-zinc-950 rounded-lg border border-zinc-800">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-white">{tip.title}</h3>
                  <span className={`px-2 py-1 rounded text-xs ${
                    tip.difficulty === 'beginner' ? 'bg-green-900 text-green-300' :
                    tip.difficulty === 'intermediate' ? 'bg-yellow-900 text-yellow-300' :
                    'bg-red-900 text-red-300'
                  }`}>
                    {tip.difficulty}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-2">{tip.description}</p>
                <span className="text-xs text-gray-500 capitalize">{tip.category}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Equipment Deals */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-red-500" />
              Equipment Deals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {equipmentDeals.map((deal) => (
                <div key={deal.id} className="p-4 bg-zinc-950 rounded-lg border border-zinc-800 hover:border-red-600 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-white font-semibold">{deal.name}</h3>
                    <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
                      {deal.discount}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{deal.brand} • {deal.retailer}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 line-through">${deal.originalPrice}</span>
                    <span className="text-green-400 font-bold">${deal.salePrice}</span>
                  </div>
                  {deal.expiresAt && (
                    <p className="text-xs text-yellow-500 mt-2">Expires: {deal.expiresAt}</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Local Courses */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-500" />
              Local Course Conditions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {localCourses.map((course) => (
                <div key={course.id} className="p-4 bg-zinc-950 rounded-lg border border-zinc-800">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-white font-semibold">{course.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs ${
                      course.condition === 'excellent' ? 'bg-green-900 text-green-300' :
                      course.condition === 'good' ? 'bg-blue-900 text-blue-300' :
                      'bg-yellow-900 text-yellow-300'
                    }`}>
                      {course.condition}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{course.location}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                    <span className="flex items-center gap-1">
                      <Cloud className="w-4 h-4" />
                      {course.weather.temp}°C
                    </span>
                    <span className="flex items-center gap-1">
                      <Wind className="w-4 h-4" />
                      {course.weather.windSpeed} km/h
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">{course.notes}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Goals */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-500" />
            Golf Goals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {goals.map((goal) => (
              <div key={goal.id} className="flex items-center justify-between p-3 bg-zinc-950 rounded-lg border border-zinc-800">
                <div>
                  <h3 className="text-white font-medium">{goal.title}</h3>
                  <p className="text-xs text-gray-400">Target: {goal.targetDate}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${
                  goal.status === 'completed' ? 'bg-green-900 text-green-300' :
                  goal.status === 'in_progress' ? 'bg-blue-900 text-blue-300' :
                  'bg-gray-800 text-gray-400'
                }`}>
                  {goal.status.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}