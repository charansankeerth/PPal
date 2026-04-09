export interface Plant {
  id: string;
  name: string;
  type: string;
  image: string;
  healthStatus: 'Healthy' | 'Needs Attention' | 'Critical';
  lastWatered: string;
  nextWatering: string;
  location: 'Indoor' | 'Outdoor';
  temperature: number;
  humidity: number;
  light: string;
  history: { date: string; event: string }[];
}

export const mockPlants: Plant[] = [
  {
    id: '1',
    name: 'Monstera Deliciosa',
    type: 'Tropical',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800',
    healthStatus: 'Healthy',
    lastWatered: '2023-10-25',
    nextWatering: '2023-11-01',
    location: 'Indoor',
    temperature: 22,
    humidity: 60,
    light: 'Bright Indirect',
    history: [
      { date: '2023-10-25', event: 'Watered' },
      { date: '2023-10-15', event: 'Fertilized' },
    ]
  },
  {
    id: '2',
    name: 'Snake Plant',
    type: 'Succulent',
    image: 'https://images.unsplash.com/photo-1599598425947-d351bd8fcf41?auto=format&fit=crop&q=80&w=800',
    healthStatus: 'Needs Attention',
    lastWatered: '2023-10-10',
    nextWatering: '2023-10-24', // Overdue
    location: 'Indoor',
    temperature: 20,
    humidity: 40,
    light: 'Low to Bright',
    history: [
      { date: '2023-10-10', event: 'Watered' },
    ]
  },
  {
    id: '3',
    name: 'Fiddle Leaf Fig',
    type: 'Tree',
    image: 'https://images.unsplash.com/photo-1597055181300-e30ba15247b5?auto=format&fit=crop&q=80&w=800',
    healthStatus: 'Critical',
    lastWatered: '2023-10-20',
    nextWatering: '2023-10-27',
    location: 'Indoor',
    temperature: 24,
    humidity: 55,
    light: 'Bright Direct',
    history: [
      { date: '2023-10-20', event: 'Watered' },
      { date: '2023-10-22', event: 'Leaves drooping reported' },
    ]
  },
  {
    id: '4',
    name: 'Pothos',
    type: 'Vine',
    image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=800',
    healthStatus: 'Healthy',
    lastWatered: '2023-10-26',
    nextWatering: '2023-11-02',
    location: 'Indoor',
    temperature: 21,
    humidity: 50,
    light: 'Low to Medium',
    history: [
      { date: '2023-10-26', event: 'Watered' },
    ]
  }
];

export const mockStats = {
  totalPlants: 12,
  needsWater: 3,
  healthy: 9,
};

export const mockActivity = [
  { id: 1, type: 'water', plantName: 'Monstera', time: '2 hours ago' },
  { id: 2, type: 'issue', plantName: 'Fiddle Leaf Fig', time: '5 hours ago', detail: 'Brown spots detected' },
  { id: 3, type: 'add', plantName: 'Pothos', time: '1 day ago' },
];

export interface Task {
  id: string;
  plantId: string;
  plantName: string;
  plantImage: string;
  type: 'Water' | 'Fertilize' | 'Prune' | 'Repot' | 'Pest Check';
  dueDate: string;
  frequency: number; // days
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'Completed' | 'Overdue' | 'Snoozed';
  notes?: string;
}

export const mockTasks: Task[] = [
  {
    id: '1',
    plantId: '1',
    plantName: 'Monstera Deliciosa',
    plantImage: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800',
    type: 'Water',
    dueDate: '2023-10-27', // Today/Tomorrow context depends on "current date" but we'll use static
    frequency: 7,
    priority: 'High',
    status: 'Pending',
  },
  {
    id: '2',
    plantId: '2',
    plantName: 'Snake Plant',
    plantImage: 'https://images.unsplash.com/photo-1599598425947-d351bd8fcf41?auto=format&fit=crop&q=80&w=800',
    type: 'Fertilize',
    dueDate: '2023-10-28',
    frequency: 30,
    priority: 'Medium',
    status: 'Pending',
  },
  {
    id: '3',
    plantId: '3',
    plantName: 'Fiddle Leaf Fig',
    plantImage: 'https://images.unsplash.com/photo-1597055181300-e30ba15247b5?auto=format&fit=crop&q=80&w=800',
    type: 'Prune',
    dueDate: '2023-10-25', // Overdue
    frequency: 60,
    priority: 'Low',
    status: 'Overdue',
  },
  {
    id: '4',
    plantId: '4',
    plantName: 'Pothos',
    plantImage: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=800',
    type: 'Water',
    dueDate: '2023-10-26',
    frequency: 5,
    priority: 'High',
    status: 'Completed',
  },
  {
    id: '5',
    plantId: '1',
    plantName: 'Monstera Deliciosa',
    plantImage: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800',
    type: 'Pest Check',
    dueDate: '2023-11-01',
    frequency: 14,
    priority: 'Medium',
    status: 'Pending',
  }
];

export const mockLibrary = [
  {
    id: 1,
    name: 'Aloe Vera',
    water: 'Every 3 weeks',
    light: 'Bright, direct',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=800' // Placeholder
  },
  {
    id: 2,
    name: 'Peace Lily',
    water: 'Weekly',
    light: 'Low to medium',
    difficulty: 'Medium',
    image: 'https://images.unsplash.com/photo-1593696954577-ab3d39317b97?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    name: 'Spider Plant',
    water: 'Weekly',
    light: 'Bright, indirect',
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1572688484279-a27d55666426?auto=format&fit=crop&q=80&w=800'
  }
];
