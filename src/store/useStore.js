import { create } from 'zustand'

export const useStore = create((set, get) => ({
  // User state
  user: null,
  credits: 3,
  tier: 'free',
  
  // UI state
  currentTab: 'loops',
  isGenerating: false,
  
  // Audio state
  currentTrack: null,
  isPlaying: false,
  
  // Generated content
  generations: [],
  tracks: [],
  
  // Actions
  setUser: (user) => set({ user }),
  setCredits: (credits) => set({ credits }),
  setCurrentTab: (tab) => set({ currentTab: tab }),
  setIsGenerating: (generating) => set({ isGenerating: generating }),
  setCurrentTrack: (track) => set({ currentTrack: track }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  
  addGeneration: (generation) => set((state) => ({
    generations: [generation, ...state.generations]
  })),
  
  useCredit: () => set((state) => ({
    credits: Math.max(0, state.credits - 1)
  })),
  
  // Mock AI generation function
  generateLoop: async (params) => {
    const { mood, genre, bpm, key } = params
    set({ isGenerating: true })
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Mock generation result
      const generation = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'loop',
        params: { mood, genre, bpm, key },
        audioUrl: '/api/mock-audio.mp3', // Mock URL
        status: 'completed',
        createdAt: new Date().toISOString(),
      }
      
      get().addGeneration(generation)
      get().useCredit()
      
      return generation
    } finally {
      set({ isGenerating: false })
    }
  }
}))