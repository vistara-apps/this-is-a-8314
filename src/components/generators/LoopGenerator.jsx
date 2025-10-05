import React, { useState } from 'react'
import { Play, Download, Save, Sparkles } from 'lucide-react'
import { useStore } from '../../store/useStore'
import { Button } from '../ui/Button'
import { Select } from '../ui/Select'
import { Card } from '../ui/Card'
import toast from 'react-hot-toast'

const moods = [
  { value: 'chill', label: '😌 Chill' },
  { value: 'energetic', label: '⚡ Energetic' },
  { value: 'dark', label: '🌙 Dark' },
  { value: 'happy', label: '☀️ Happy' },
  { value: 'melancholic', label: '💙 Melancholic' }
]

const genres = [
  { value: 'lofi', label: 'Lo-fi Hip Hop' },
  { value: 'trap', label: 'Trap' },
  { value: 'house', label: 'House' },
  { value: 'techno', label: 'Techno' },
  { value: 'ambient', label: 'Ambient' },
  { value: 'dnb', label: 'Drum & Bass' }
]

const keys = [
  { value: 'C', label: 'C Major' },
  { value: 'Am', label: 'A Minor' },
  { value: 'G', label: 'G Major' },
  { value: 'Em', label: 'E Minor' },
  { value: 'F', label: 'F Major' },
  { value: 'Dm', label: 'D Minor' }
]

export function LoopGenerator() {
  const { credits, tier, isGenerating, generations, generateLoop } = useStore()
  const [params, setParams] = useState({
    mood: 'chill',
    genre: 'lofi',
    bpm: 90,
    key: 'C'
  })
  
  const canGenerate = credits > 0 || tier !== 'free'
  
  const handleGenerate = async () => {
    if (!canGenerate) {
      toast.error('No credits remaining. Upgrade to Pro for unlimited generations!')
      return
    }
    
    try {
      const generation = await generateLoop(params)
      toast.success('Loop generated successfully!')
    } catch (error) {
      toast.error('Failed to generate loop. Please try again.')
    }
  }
  
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Generator Controls */}
      <Card>
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-semibold">AI Loop Generator</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Mood</label>
              <Select
                options={moods}
                value={params.mood}
                onChange={(value) => setParams(prev => ({ ...prev, mood: value }))}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Genre</label>
              <Select
                options={genres}
                value={params.genre}
                onChange={(value) => setParams(prev => ({ ...prev, genre: value }))}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">BPM</label>
              <input
                type="range"
                min="60"
                max="180"
                value={params.bpm}
                onChange={(e) => setParams(prev => ({ ...prev, bpm: parseInt(e.target.value) }))}
                className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="text-center text-sm text-textMuted mt-1">{params.bpm} BPM</div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Key</label>
              <Select
                options={keys}
                value={params.key}
                onChange={(value) => setParams(prev => ({ ...prev, key: value }))}
              />
            </div>
          </div>
          
          <Button
            onClick={handleGenerate}
            disabled={!canGenerate}
            loading={isGenerating}
            className="w-full md:w-auto"
          >
            {isGenerating ? 'Generating...' : 'Generate Loop'}
          </Button>
          
          {!canGenerate && (
            <div className="text-sm text-accent bg-accent/10 p-3 rounded-lg border border-accent/20">
              You're out of free credits! Upgrade to Pro for unlimited generations.
            </div>
          )}
        </div>
      </Card>
      
      {/* Generated Loops */}
      {generations.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Your Generated Loops</h3>
          <div className="grid gap-4">
            {generations.filter(g => g.type === 'loop').map((generation) => (
              <LoopCard key={generation.id} generation={generation} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function LoopCard({ generation }) {
  const [isPlaying, setIsPlaying] = useState(false)
  
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 rounded-full"
          >
            <Play className="w-5 h-5" />
          </Button>
          
          <div>
            <div className="font-medium capitalize">
              {generation.params.mood} {generation.params.genre}
            </div>
            <div className="text-sm text-textMuted">
              {generation.params.bpm} BPM • {generation.params.key}
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Save className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      {/* Mock Waveform */}
      <div className="mt-4 h-16 bg-surface/50 rounded-lg flex items-center justify-center">
        <div className="flex items-center space-x-1">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="w-1 bg-primary/60 rounded-full"
              style={{
                height: `${Math.random() * 100 + 20}%`,
                opacity: isPlaying && i < 25 ? 1 : 0.3
              }}
            />
          ))}
        </div>
      </div>
    </Card>
  )
}