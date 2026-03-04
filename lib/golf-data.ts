export interface GolfRound {
  id: string;
  date: string;
  course: string;
  score: number;
  par: number;
  putts: number;
  fairwaysHit: number;
  fairwaysTotal: number;
  greensInRegulation: number;
  notes: string;
}

export interface GolfGoal {
  id: string;
  title: string;
  targetDate: string;
  status: 'in_progress' | 'completed' | 'not_started';
  category: 'handicap' | 'distance' | 'accuracy' | 'short_game' | 'mental';
}

export interface SwingTip {
  id: string;
  title: string;
  description: string;
  videoUrl?: string;
  category: 'driver' | 'irons' | 'putting' | 'chipping' | 'bunker' | 'mental';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  addedDate: string;
}

export interface EquipmentDeal {
  id: string;
  name: string;
  type: 'driver' | 'iron_set' | 'putter' | 'wedge' | 'hybrid' | 'wood' | 'accessories';
  brand: string;
  originalPrice: number;
  salePrice: number;
  discount: string;
  retailer: string;
  link: string;
  expiresAt?: string;
}

export interface CourseInfo {
  id: string;
  name: string;
  location: string;
  difficulty: 'easy' | 'moderate' | 'difficult' | 'expert';
  greenFee: string;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  weather: {
    temp: number;
    condition: string;
    windSpeed: number;
    precipitation: string;
  };
  teeTimeAvailability: 'high' | 'medium' | 'low';
  notes: string;
}

export const GOLF_DATA = {
  rounds: [
    {
      id: '1',
      date: '2026-02-15',
      course: 'Oakville Golf Club',
      score: 92,
      par: 72,
      putts: 34,
      fairwaysHit: 7,
      fairwaysTotal: 14,
      greensInRegulation: 6,
      notes: 'Driver was inconsistent today. Need to work on alignment.'
    }
  ] as GolfRound[],
  
  goals: [
    {
      id: '1',
      title: 'Break 90 consistently',
      targetDate: '2026-06-01',
      status: 'in_progress',
      category: 'handicap'
    },
    {
      id: '2',
      title: 'Improve putting average to 32 putts/round',
      targetDate: '2026-05-01',
      status: 'in_progress',
      category: 'short_game'
    },
    {
      id: '3',
      title: 'Hit 60% of fairways',
      targetDate: '2026-07-01',
      status: 'in_progress',
      category: 'accuracy'
    }
  ] as GolfGoal[],
  
  swingTips: [
    {
      id: '1',
      title: 'The Anti-Slice Setup',
      description: 'Close your stance slightly and strengthen your grip to eliminate that pesky slice. Aim your feet right of target while keeping shoulders parallel.',
      category: 'driver',
      difficulty: 'beginner',
      addedDate: '2026-03-03'
    },
    {
      id: '2',
      title: 'Quiet Hands for Better Putting',
      description: 'Keep your wrists firm and let your shoulders do the work. Think "rock the shoulders, not the wrists" for smoother strokes.',
      category: 'putting',
      difficulty: 'intermediate',
      addedDate: '2026-03-02'
    },
    {
      id: '3',
      title: 'The 3-Quarter Swing for Control',
      description: 'For approach shots, try a 3/4 swing instead of full power. Better contact beats maximum distance every time.',
      category: 'irons',
      difficulty: 'intermediate',
      addedDate: '2026-03-01'
    }
  ] as SwingTip[],
  
  equipmentDeals: [
    {
      id: '1',
      name: 'TaylorMade Stealth 2 Driver',
      type: 'driver',
      brand: 'TaylorMade',
      originalPrice: 599.99,
      salePrice: 449.99,
      discount: '25% OFF',
      retailer: 'Golf Town',
      link: '#',
      expiresAt: '2026-03-15'
    },
    {
      id: '2',
      name: 'Titleist Pro V1 Golf Balls (Dozen)',
      type: 'accessories',
      brand: 'Titleist',
      originalPrice: 64.99,
      salePrice: 54.99,
      discount: '15% OFF',
      retailer: 'Sport Chek',
      link: '#',
      expiresAt: '2026-03-10'
    }
  ] as EquipmentDeal[],
  
  localCourses: [
    {
      id: '1',
      name: 'Oakville Golf Club',
      location: 'Oakville, ON',
      difficulty: 'moderate',
      greenFee: '$85-$120',
      condition: 'excellent',
      weather: {
        temp: 8,
        condition: 'Partly Cloudy',
        windSpeed: 12,
        precipitation: '0%'
      },
      teeTimeAvailability: 'medium',
      notes: 'Greens are rolling fast. Aeration completed last week.'
    },
    {
      id: '2',
      name: 'Burlington Golf & Country Club',
      location: 'Burlington, ON',
      difficulty: 'difficult',
      greenFee: '$95-$140',
      condition: 'good',
      weather: {
        temp: 8,
        condition: 'Partly Cloudy',
        windSpeed: 14,
        precipitation: '0%'
      },
      teeTimeAvailability: 'high',
      notes: 'Course in great shape for early season.'
    },
    {
      id: '3',
      name: 'Mississauga Golf & Country Club',
      location: 'Mississauga, ON',
      difficulty: 'moderate',
      greenFee: '$75-$110',
      condition: 'good',
      weather: {
        temp: 9,
        condition: 'Sunny',
        windSpeed: 10,
        precipitation: '0%'
      },
      teeTimeAvailability: 'medium',
      notes: 'Perfect conditions this weekend.'
    }
  ] as CourseInfo[]
};