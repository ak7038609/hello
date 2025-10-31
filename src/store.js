import { create } from 'zustand';

const useStore = create((set) => ({
  level: 1,
  xp: 0,
  sweatTokens: 0,
  username: 'Operator_7',
  users: [
    { id: 1, name: 'Sonic', xp: 950, level: 10, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
    { id: 2, name: 'Shadow', xp: 850, level: 9, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e' },
    { id: 3, name: 'Tails', xp: 750, level: 8, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704f' },
  ],
  challenges: {
    daily: [
      { id: 'd1', text: 'Walk 5,000 steps', completed: true },
      { id: 'd2', text: 'Drink 8 glasses of water', completed: false },
    ],
    weekly: [
      { id: 'w1', text: 'Complete 3 workouts', completed: false },
    ],
    seasonal: [
        { id: 's1', text: 'Join the Summer Sprint challenge', completed: false },
    ]
  },
  missions: [
    { id: 'm1', title: 'First Steps', description: 'Walk 10,000 steps in a single day.', xp: 100, tokens: 10, completed: false },
    { id: 'm2', title: 'Hydration Hero', description: 'Drink 8 glasses of water for 7 consecutive days.', xp: 250, tokens: 25, completed: false },
    { id: 'm3', title: 'Workout Warrior', description: 'Complete 5 workouts in a week.', xp: 500, tokens: 50, completed: false },
  ],
  increaseXp: (amount) => set((state) => ({ xp: state.xp + amount })),
  increaseLevel: () => set((state) => ({ level: state.level + 1 })),
  increaseSweatTokens: (amount) => set((state) => ({ sweatTokens: state.sweatTokens + amount })),
  setUsername: (newUsername) => set({ username: newUsername }),
  completeMission: (missionId) => set((state) => {
    const mission = state.missions.find(m => m.id === missionId);
    if (mission && !mission.completed) {
      return {
        missions: state.missions.map(m => m.id === missionId ? { ...m, completed: true } : m),
        xp: state.xp + mission.xp,
        sweatTokens: state.sweatTokens + mission.tokens,
      };
    }
    return state;
  }),
}));

export default useStore;
